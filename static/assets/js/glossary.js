function search_glossary_terms() {
  let input = document.getElementById("glossary-searchbar").value;
  input = input.toLowerCase();
  let glossary_item = document.getElementsByClassName("glossary-item");
  let parent_item_count = 0;
  let parent_section = "";
  let prev_parent_section = "";

  for (i = 0; i < glossary_item.length; i++) {
    parent_section = get_glossary_section(glossary_item[i]);
    if (parent_section !== prev_parent_section) {
      parent_item_count = 0;
    }

    if (!glossary_item[i].innerHTML.toLowerCase().includes(input)) {
      glossary_item[i].style.display = "none";
    } else {
      glossary_item[i].style.display = "";
      parent_item_count++;
      //alert(parent_section.innerHTML);
    }

    //alert(parent_section.innerHTML + " - " + parent_item_count);
    if (parent_item_count == 0) {
      parent_section.style.display = "none";
    } else {
      parent_section.style.display = "flex";
    }
    prev_parent_section = parent_section;
  }
}

function get_glossary_section(item) {
  let div = item;
  //alert(div.className);

  while ((div = div.previousSibling) !== null) {
    //Loop through all previous divs
    temp = div.previousSibling; // get the div's previousSibling
    if (temp && temp.className === "glossary-section") {
      // does it exist and have the right class?
      ele = temp; // we found it!
      return ele;
    }
  }
}

function toggleTooltipHover() {
  var tooltips = document.querySelectorAll("[data-glossary-toggle]");

  for (var i = 0; i < tooltips.length; i++) {
    var tooltip = tooltips[i];

    tooltip.toggleAttribute("data-hoverable");
  }
}

// This is a bit of a misleading name: the tooltips are active by default,
// `activateTooltips` adds event listeners to prevent other tooltips
// from being displayed on hover when one has been activated by focus
function activateTooltips() {
  var tooltips = document.querySelectorAll("[data-glossary-toggle]");

  for (var i = 0; i < tooltips.length; i++) {
    var tooltip = tooltips[i];

    tooltip.addEventListener("focus", toggleTooltipHover);
    tooltip.addEventListener("blur", toggleTooltipHover);
  }
}
