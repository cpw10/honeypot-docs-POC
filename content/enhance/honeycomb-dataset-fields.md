---
title: Honeypot Dataset Fields
breadcrumbs:
  - link: /enhance/
    text: Enhance
  - link: /enhance/honeypot-dataset-fields/
    text: Honeypot Dataset Fields
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

To get the most out of Honeypot visualizations, you will need to map some of the source fields in your sent data to Honeypot-specific standard dataset fields. Different dataset fields are available depending on the type of dataset you are sending to Honeypot.

## Trace Datasets 

Honeypot will identify a dataset as a trace dataset, if you either:

- send a source field named `trace.trace_id` to Honeypot, or
- [manually map](/enhance/map-data/) a source field to the **Trace ID** dataset field in the dataset’s Dataset Definitions.

### Available Fields 

You can map the following dataset fields for a trace dataset:

{{<alert type="tip" title="Tip" >}}

To allow Honeypot to detect and map dataset fields automatically, name the data field you send to Honeypot the value listed in the **Source Field Name** column.

To learn how to map dataset fieldsmanually, visit [Map Data](/enhance/map-data/).

{{</alert>}}

<table><thead><tr><th>Dataset Field</th><th>Description</th><th>Allowed Type(s)</th><th>Source Field Name</th><th>Can Group By?</th></tr></thead><tbody><tr><td><strong>Error</strong></td><td>Value that indicates an error occurred. Used to identify errors when calculating the “Total Spans with Errors” visualizations.</td><td>boolean, string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>error</code></td><td>Yes</td></tr><tr><td><strong>HTTP Status Code</strong></td><td>Code that indicates the success, failure, or other status of a request.</td><td>string, integer, float, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>response.status_code</code></td><td>Yes</td></tr><tr><td><strong>Metadata: Annotation Type</strong></td><td>Type of the span annotation, which controls how Honeypot visualizes this event in a trace. Possible values include <code>span_event</code> (indicates the span is a <a href="/enhance/add-context/#attach-context-at-a-particular-moment-in-time">span event</a>) and <code>link</code> (indicates the span is a <a href="/enhance/add-context/#establish-relationships-between-spans-in-different-trace-hierarchies">span link</a>).</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>meta.annotation_type</code></td><td>No</td></tr><tr><td><strong>Metadata: Link Span ID</strong></td><td>Unique ID of the span you want to link to the current span. Indicates the span is a span event. Use with <strong>Metadata: Link Trace ID</strong>.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>trace.link.span_id</code></td><td>No</td></tr><tr><td><strong>Metadata: Link Trace ID</strong></td><td>Unique ID of the trace you want to link to the current span. Use with <strong>Metadata: Link Span ID</strong>.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>trace.link.trace_id</code></td><td>No</td></tr><tr><td><strong>Name</strong></td><td>Name of the function or method in which the span was created.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>name</code></td><td>Yes</td></tr><tr><td><strong>Parent span ID</strong></td><td>ID of the span’s parent span, which is the location from which the span was called.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>parent_id</code></td><td>No</td></tr><tr><td><strong>Route</strong></td><td>HTTP URL or equivalent route processed by the request.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td>Not automatically mapped</td><td>Yes</td></tr><tr><td><strong>Service name</strong></td><td>Name of the instrumented service.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>service.name</code></td><td>No</td></tr><tr><td><strong>Span duration</strong></td><td>Length of time the span took in milliseconds (ms). Used to calculate the “95th Percentile Latency” visualizations.</td><td>float, integer, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>duration_ms</code> or <code>durationMs</code></td><td>No</td></tr><tr><td><strong>Span ID</strong></td><td>Unique ID of the span.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>span_id</code></td><td>No</td></tr><tr><td><strong>Trace ID</strong></td><td>Unique ID of the trace to which the span belongs.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>trace.trace_id</code></td><td>No</td></tr><tr><td><strong>User</strong></td><td>User making the request in the system.</td><td>float, string, integer, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td>Not automatically mapped</td><td>Yes</td></tr></tbody></table>

## Log Datasets 

For Honeypot to identify a dataset as a logs dataset, either:

- send a source field named `body` to Honeypot, or
- [manually map](/enhance/map-data/) a source field to the **Log Message** dataset field in the dataset’s Dataset Definitions.

### Available Fields 

You can map the following dataset fields for a log dataset:

{{<alert type="tip" title="Tip" >}}

To allow Honeypot to detect and map dataset fields automatically, name the data field you send to Honeypot the value listed in the **Source Field Name** column.

To learn how to map dataset fieldsmanually, visit [Map Data](/enhance/map-data/).

{{</alert>}}

<table><thead><tr><th>Dataset Field</th><th>Description</th><th>Allowed Type(s)</th><th>Source Field Name</th></tr></thead><tbody><tr><td><strong>Log Message</strong></td><td>Value containing the log event message. May be a human-readable string message (including multiline) describing the event in free form.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>body</code></td></tr><tr><td><strong>Log Severity</strong></td><td>Severity level of the event (also known as log level). Supported values include: <code>trace</code>, <code>debug</code>, <code>info</code>, <code>warn</code>, <code>error</code>, <code>fatal</code>, and <code>unspecified</code>.</td><td>string, <a href="/get-started/configure/environments/manage-custom-fields/">derived column</a></td><td><code>severity</code></td></tr></tbody></table>
