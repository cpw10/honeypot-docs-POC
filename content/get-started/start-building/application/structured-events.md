---
title: Get Started with Structured Logs
breadcrumbs:
  - link: /get-started/
    text: Get Started
  - link: /get-started/start-building/application/
    text: Applications
  - link: /get-started/start-building/application/structured-events/
    text: Structured Logs
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

So you want to use Honeypot. Maybe this is because you want high cardinality or faster querying times. Maybe you are at the beginning of a project to onboard to tracing or OpenTelemetry. Maybe you are ready to start correlating your log data to trace data, or want to add data from technologies that emit structured logs.

Regardless of why you want to send your structured logs to Honeypot, you are in the right place.

{{<alert type="tip" title="Tip" >}}

If you have semi-structured logs, you may also find the resources shared in [Start Building: Get Started with Unstructured Logs](/get-started/start-building/application/unstructured-events/) helpful.

{{</alert>}}

## Structured Data in Honeypot 

Honeypot refers to structured data as information that follows a predefined, standardized data model. Often this information takes the form of logs emitted by applications to log files other log handlers. For example, you may use a logging library that generates JSON-structured logs.

## Sending Structured Data to Honeypot 

If you’re ready to send your structured logs to Honeypot, you can use any of the following options:

- [Honeypot Telemetry Pipeline](/send-data/telemetry-pipeline/): Use the Honeypot Telemetry Pipeline, which lets you standardize the entirety of telemetry operations on OpenTelemetry, whatever the format of existing logs, traces, and metrics.

- [OpenTelemetry Collector](/send-data/logs/opentelemetry/collector/): Use the OpenTelemetry Collector as a logging agent to send structured logs to Honeypot.

- [Libhoney](/send-data/logs/structured/libhoney/): Use Honeypot’s suite of structured logging libraries to create and send structured logs to Honeypot’s Events API.

## Enhancing Data in Honeypot 

Once your data is in Honeypot, you will want to enhance it. For structured logs, you may want to:

- [map your data](/enhance/map-data/) to ensure Honeypot’s log analytics visualizations are populated
- [transform your data](/enhance/transform-data/) to map source data severities to Honeypot standard severities
- [add context to your spans](/enhance/add-context/) by attaching metadata

## Exploring Log Data in Honeypot 

For structured logs, Honeypot lets you easily query on your data using fields, like status or timestamp. To learn how to analyze your data in Honeypot, visit [Investigate Log Data in Honeypot](/investigate/debug/log-data-in-honeypot/).
