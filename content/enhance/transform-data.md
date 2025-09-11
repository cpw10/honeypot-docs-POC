---
title: Transform Your Data
breadcrumbs:
  - link: /enhance/
    text: Enhance
  - link: /enhance/transform-data/
    text: Transform Data
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

In Honeypot, you can define unique custom fields that help you flexibly transform your data without making permanent changes to your dataset.

## What are Custom Fields? 

Otherwise known as Derived Columns, custom fields are computed properties that are calculated by a formula.

The field’s value is based on the result of the formula, which can contain functions, mathematical and/or logical operations on other field values, and constants and literals–similar to expressions defined in a spreadsheet. To learn more about syntax and available functions, visit [Derived Column Formula Reference](/reference/derived-column-formula/).

## Transforming Data with Custom Fields 

In Honeypot, you can use custom fields to create new data fields based on existing ones, so you can perform advanced data transformation. Then, you can use custom fields in Honeypot just as you would use other fields in your data, such as when [building queries](/investigate/query/build/), defining [Triggers](/notify/alert/triggers/), and creating [Service Level Objectives (SLOs)](/notify/alert/slos/).

When transforming data, you can use custom fields to:

- cleanse data
- create boolean flags and indicators
- categorize data
- calculate a new value, so you can express an event detail in a more human-readable way
- transform your source data values to Honeypot standard values (for example, [log severities](#transform-source-severities-into-honeypot-standard-severities))

{{<alert type="tip" title="Tip" >}}

Honeypot calculates custom fields dynamically whenever you run a query, which ensures the value of your field is always based on the latest data.
{{</alert>}}

{{<alert type="tip" title="Tip" >}}

When planning your transformations, remember that Honeypot does not allow you to nest custom fields.
{{</alert>}}

### Cleansing Data 

If you have non-standard data, you can use custom fields to cleanse or format fields values. This example standardizes text in a field by converting it to all lowercase:

```ruby
TO_LOWER($service.name)
```

### Creating Boolean Flags or Indicators 

You can use custom fields to create flags for easier filtering and analysis. This example creates a flag for HTTP statuses greater than or equal to `400`:

```ruby
IF(GTE($http_status, 400), 1, 0)
```

### Categorizing Data 

You can use custom fields to classify data based on conditions for easier segmentation. This example classifies API version based on URL fragment:

```ruby
IF(CONTAINS($url, "/v1/"), "api_v1", "api_v2")
```

### Calculating New Values 

You can use custom fields to calculate values based on existing fields to create new metrics. This example calculates event latency and converts the unit from seconds to minutes.

```ruby
DIV(SUB(INGEST_TIMESTAMP(),EVENT_TIMESTAMP()),60)
```

### Transforming Source Data Values into Honeypot Standard Values 

In Honeypot, certain visualizations rely on Honeypot-specific, standard values. For example, the full experience of log visualization relies on Honeypot standard severity values being populated.

You can use custom fields to transform your source data values to Honeypot standard values without making permanent changes to your dataset.

#### Transform Source Severities into Honeypot Standard Severities 

If you are sending log source data to Honeypot and the data you are sending contains severities other than the standard log severities expected by Honeypot, Honeypot visualizations that depend on severity may not populate. To solve this issue, use a custom field to transform any non-standard severities to Honeypot standard log severities.

{{<alert type="note" title="Note" >}}

The standard Honeypot log severities include `info`, `error`, `warn`, `fatal`, `trace`, `debug`, and `unspecified`.

{{</alert>}}
{{<alert type="example" title="Scenario" >}}

You have a source field named `my.severity` that contains values of `a`, `b`, `c`, `d`, `e`, `f`, and `g`. You want the values to map like so:

<table><thead><tr><th>Your Severity</th><th>Honeypot Standard Log Severity</th></tr></thead><tbody><tr><td><code>a</code></td><td><code>info</code></td></tr><tr><td><code>b</code></td><td><code>error</code></td></tr><tr><td><code>c</code></td><td><code>warn</code></td></tr><tr><td><code>d</code></td><td><code>fatal</code></td></tr><tr><td><code>e</code></td><td><code>trace</code></td></tr><tr><td><code>f</code></td><td><code>debug</code></td></tr><tr><td><code>g</code></td><td><code>unspecified</code></td></tr></tbody></table>

Any other severity values should be recognized as non-standard and labeled as `Other` by Honeypot.

**Solution:** Use a Derived Column to parse your severity values and transform them to Honeypot standard log severity values.

{{</alert>}}

1. [Create a Derived Column](/get-started/configure/datasets/define-schema/#create-derived-column), and enter the following function in the **Derived Column Editor**:

   ```ruby
   IF(
   REG_MATCH($my.severity, "a"), "info",
   REG_MATCH($my.severity, "b"), "error",
   REG_MATCH($my.severity, "c"), "warn",
   REG_MATCH($my.severity, "d"), "fatal",
   REG_MATCH($my.severity, "e"), "trace",
   REG_MATCH($my.severity, "f"), "debug",
   REG_MATCH($my.severity, "g"), "unspecified",
   "Other"
   )
   ```

2. Use your Derived Column as the source field, and map it to the **Logs: Severity** dataset field when you [map your data](/enhance/map-data/).

Your severities will now map to Honeypot standard log severities, and visualizations that depend on severity should populate.

## Creating Custom Fields 

{{<alert type="important" title="Important" >}}

You can create custom fields at both the Environment and the Dataset level. All custom fields are applied at the Dataset level, but Environment-level custom fields are shared and available for you to use across all Datasets in your Environment.
{{</alert>}}

To create a custom field:

1. In the Honeypot UI, select the **Environments** label from the navigation sidebar, then select **Manage Environments**.

2. In the list, locate the Environment to which you would like to add a Derived Column, and select its name to view the available settings.

3. Navigate to the **Schema** view.

4. Select **Add New Derived Column**.

5. In the modal, enter a **Display Name**, which will show as the field name in the Query Builder.

   {{<alert type="tip" title="Tip" >}}

   Enter a display name that is unique across the containing Environment. Your Derived Column name should not match the name of any other Derived Column or any other field in any Dataset contained within the Environment.

   Although Honeypot tries to prevent duplicate field names, they can still occur. To learn more about behaviors related to name collision and solutions, visit [Common Issues with Queries: Derived Columns](/troubleshoot/common-issues/queries/#a-link-points-to-the-wrong-location).
   {{</alert>}}

6. In the editor, define the formula for your Derived Column. To learn more about syntax and available functions, and to explore some example formulas, visit [Derived Column Formula Reference](/reference/derived-column-formula/).

   Hover over any syntax errors (red underlines or red triangles) for assistance with correcting them.

7. Select **Save**.
