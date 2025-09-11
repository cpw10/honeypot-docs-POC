import path from "path";
import fs from "fs";
import YAML from "yaml";
import rehypeParse from "rehype-parse";
import rehypeRemark from "rehype-remark";
import remarkStringify from "remark-stringify";
import { unified } from "unified";
import { toHtml } from "hast-util-to-html";
import { fromHtml } from "hast-util-from-html";
import { table } from "console";

const seoObject = {
  title: "",
  description: "",
  canonical_url: "",
  open_graph_type: "website",
  no_index: false,
  author_twitter_handle: "",
  featured_image: "",
};
const indexPages = [];

(async () => {
  // TODO:
  // Loop over pages in the content folder
  // Detect whether it's a sidebar category heading
  // If not create a normal markdown page
  // If it is we will create a content_blocks page with card grid (Still to write this part)
  // For a single page

  // Get the data file that contains index page info and find index pages
  // If an entry in the yml file contains a link, text, and subitems it is an index page
  const pathToDataFile = path.join("data", "sidebar.yml");
  const dataFileData = await fs.promises.readFile(pathToDataFile, "utf-8");
  const sidebarPageSections = YAML.parse(dataFileData).sections;
  for (const pageSection of sidebarPageSections) {
    findIndexPages(pageSection);
  }

  // Loop over all the pages in the content dir and run the correct parser over them
  // If they're not in the indexPages obj they can be parsed as a normal doc
  const contentDirPath = "content";
  const contentFiles = await fs.promises.readdir(contentDirPath, {
    recursive: true,
  });

  await Promise.all(
    contentFiles.map(async (filePath) => {
      const contentFilePath = path.join(contentDirPath, filePath);

      const isDirectory = (
        await fs.promises.lstat(contentFilePath)
      ).isDirectory();
      if (isDirectory) {
        return;
      }

      if (!indexPages.includes(filePath)) {
        // Get frontmatter and turn html into markdown
        const pageContent = await fs.promises.readFile(
          contentFilePath,
          "utf-8"
        );
        const frontMatterRemoved = pageContent.replace("---\n---", "");
        const htmlData = fromHtml(frontMatterRemoved);
        const pageBody = htmlData.children[0].children[1];
        const pageContents = pageBody.children[0].children;

        const frontMatterDataToWrite = {};

        if (!pageContents) {
          return;
        }

        for (const [index, pageItem] of pageContents?.entries()) {
          // Get the page's breadcrumb data and then delete the breadcrumb node from the pageContents
          if (
            pageItem.tagName == "ol" &&
            pageItem.properties?.className?.[0] == "breadcrumb-bar"
          ) {
            frontMatterDataToWrite["breadcrumbBar"] = [];

            for (const breadcrumbItem of pageItem.children) {
              if (breadcrumbItem.tagName == "li") {
                for (const breadcrumbItemText of breadcrumbItem.children) {
                  if (!isElementWhiteSpace(breadcrumbItemText)) {
                    const formattedBreadcrumb = {
                      link: breadcrumbItemText.properties.href,
                      text: breadcrumbItemText.children[0].value,
                    };
                    frontMatterDataToWrite.breadcrumbBar.push(
                      formattedBreadcrumb
                    );
                  }
                }
              }
            }
            pageContents.splice(index, 1);
          }

          // Get the page's title then delete that element
          if (
            pageItem.tagName == "h1" &&
            pageItem.properties.className[0] == "page-title"
          ) {
            frontMatterDataToWrite["pageTitle"] = pageItem.children[0].value;
            pageContents.splice(index, 1);
          }

          // Get rid of the page's TOC if there are any
          if (pageItem.properties?.id == "container-toggle-toc") {
            pageContents.splice(index, 1);
          }
        }

        // Build the page's frontmatter
        const frontmatter = YAML.stringify({
          title: frontMatterDataToWrite.pageTitle.trim(),
          breadcrumbs: frontMatterDataToWrite.breadcrumbBar,
          seo: seoObject,
        });

        // Get the page's body content
        // Parse it into markdown
        const file = await unified()
          .use(rehypeParse)
          .use(rehypeRemark, {
            handlers: {
              br(state, node) {
                /** @type {Html} */
                const result = { type: "html", value: toHtml(node) };
                state.patch(node, result);
                return result;
              },
              table(state, node) {
                /** @type {Html} */
                const result = { type: "html", value: toHtml(node) };
                state.patch(node, result);
                return result;
              },
            },
          })
          .use(remarkStringify)
          .process(toHtml(pageContents));

        const markdownBodyContent = file.value;

        // Write a new page in the same location that contains the page's frontmatter and body content parsed into markdown
        const pageToWrite = [
          "---",
          frontmatter,
          "---",
          markdownBodyContent,
        ].join("\n");
        const filePathToWrite = contentFilePath.replace("/_index.md", ".md");

        await fs.promises.writeFile(filePathToWrite, pageToWrite);
      }
    })
  );
})();

function isElementWhiteSpace(hastElement) {
  if (hastElement.type == "text" && !hastElement.value?.trim()) {
    return true;
  }
  return false;
}

function findIndexPages(pageSection) {
  if (!pageSection.sub_menu?.length) {
    return;
  }

  for (const subMenuItem of pageSection.sub_menu) {
    if (subMenuItem.sub_menu?.length) {
      findIndexPages(subMenuItem);
    }
  }

  if (pageSection.link) {
    indexPages.push(pageSection.link);
    return;
  }
}
