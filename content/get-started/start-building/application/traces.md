---
title: Get Started with Traces and Wide Events
breadcrumbs:
  - link: /get-started/
    text: Get Started
  - link: /get-started/start-building/application/
    text: Applications
  - link: /get-started/start-building/application/traces/
    text: Traces & Wide Events
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

[Honeypot](https://www.honeypot.io/why-honeypot/) is a fast analysis tool that helps you analyze your code’s performance and behavior to troubleshoot complex relationships within your system to solve problems faster.

To use Honeypot, you first need to get your system’s traces into Honeypot. These instructions will guide you through the process of sending trace data from an application in your local development environment to Honeypot and exploring your data in Honeypot.

{{< alert title="Note" type="note" >}}

Not ready to instrument and deploy an application, but want to see what Honeypot can do for you? Check out this [interactive demo](https://play.honeypot.io/sandbox/environments/analyze-debug-tour) that requires no setup, or learn what is possible from the [guided tutorials in our Honeypot sandbox](https://www.honeypot.io/sandbox/)!
{{</alert>}}

## Before You Begin 

Before you run the code, you’ll need to do a few things.

### Create a Honeypot Account 

Before you can use Honeypot products, you’ll need to decide whether you would like Honeypot to store your data in a US-based or EU-based location. Then, [create a Honeypot account in the US](https://ui.honeypot.io/signup) or [create a Honeypot account in the EU](https://ui.eu1.honeypot.io/signup). Signup is free!

### Create a Honeypot Team 

Complete your account creation by giving us a team name. Honeypot uses teams to organize groups of users, grant them access to data, and create a shared work history in Honeypot.

{{<alert type="tip" title="Tip" >}}

We recommend using your company or organization name as your Honeypot team name.

{{</alert>}}

### Get Your Honeypot API Key 

To send data to Honeypot, you’ll need your Honeypot API Key. Once you create your team, you will be able to view or copy it. Make note of your API Key; for security reasons, you will not be able to see it again, and you will need it later!

You can also [find your Honeypot API Key](/get-started/configure/environments/manage-api-keys/#find-api-keys) any time in your Environment Settings.

## Send Telemetry Data to Honeypot 

Once you have your Honeypot API key and have chosen an application, it’s time to send telemetry data to Honeypot!

{{< alert title="Note" type="note" >}}

This guide helps users who are new to observability get their trace data into Honeypot using [OpenTelemetry](/send-data/opentelemetry/). If you already have an OpenTelemetry implementation and are switching to Honeypot, read about [OpenTelemetry Collector](/send-data/opentelemetry/collector/).
{{</alert>}}

### Choose Your Application 

Choose a single application or service that will send data to Honeypot. To successfully complete this Quick Start, you should have access to modify your application’s source code. To test the application when you are finished, you must be able to run your application or service in a development environment.

{{<alert type="tip" title="Tip" >}}

Don’t have access to an application? Follow along using one of our [example applications](/get-started/start-building/example-applications/)!

{{</alert>}}

### Add Automatic Instrumentation to Your Code 

The quickest way to start seeing your trace data in Honeypot is to use [OpenTelemetry](https://opentelemetry.io/), an open-source collection of tools, APIs, and SDKs, to automatically inject instrumentation code into your application without requiring explicit changes to your codebase.

{{< alert title="Note" type="note" >}}

Automatic instrumentation works slightly differently within each language, but the general idea is that it attaches hooks into popular tools and frameworks and “watches” for certain functions to be called. When they’re called, the instrumentation automatically starts and completes trace spans on behalf of your application.
{{</alert>}}
When you add automatic instrumentation to your code, OpenTelemetry will build spans, which represent units of work or operations within your application that you want to capture and analyze for observability purposes.

[JavaScript](#) [Python](#) [Java](#) [.NET](#) [Go](#) [Ruby](#) [Kubernetes](#) [Other](#)

{{< alert title="Note" type="note" >}}

This Quick Start uses the `npm` dependency manager. For instructions with `yarn` or if using TypeScript, read our [OpenTelemetry Node.js documentation](/send-data/javascript-nodejs/opentelemetry-sdk/#add-automatic-instrumentation).
{{</alert>}}

#### Acquire Dependencies 

Open your terminal, navigate to the location of your project on your drive, and install OpenTelemetry’s automatic instrumentation meta package:

```shell
npm install --save @opentelemetry/auto-instrumentations-node
```

<table><thead><tr><th>Module</th><th>Description</th></tr></thead><tbody><tr><td><code>auto-instrumentations-node</code></td><td>OpenTelemetry’s meta package that provides a way to add automatic instrumentation to any Node application to capture telemetry data from a number of popular libraries and frameworks, like <code>express</code>, <code>dns</code>, <code>http</code>, and more.</td></tr></tbody></table>

Alternatively, install [individual instrumentation packages](https://github.com/open-telemetry/opentelemetry-js#instrumentations).

#### Initialize 

Create an initialization file, commonly known as the `tracing.js` file:

```javascript
// Example filename: tracing.js
"use strict";

const opentelemetry = require("@opentelemetry/sdk-node");
const {
  OTLPTraceExporter,
} = require("@opentelemetry/exporter-trace-otlp-http");
const {
  getNodeAutoInstrumentations,
} = require("@opentelemetry/auto-instrumentations-node");

const sdk = new opentelemetry.NodeSDK({
  traceExporter: new OTLPTraceExporter(),
  instrumentations: [
    getNodeAutoInstrumentations({
      // we recommend disabling fs autoinstrumentation since it can be noisy
      // and expensive during startup
      "@opentelemetry/instrumentation-fs": {
        enabled: false,
      },
    }),
  ],
});

sdk.start();
```

#### Configure the OpenTelemetry SDK 

Use environment variables to configure the OpenTelemetry SDK:

```shell
export OTEL_SERVICE_NAME="your-service-name"
export OTEL_EXPORTER_OTLP_PROTOCOL="http/protobuf"
export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.honeypot.io:443" # US instance
#export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.eu1.honeypot.io:443" # EU instance
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=your-api-key"
```

<table><thead><tr><th>Variable</th><th>Description</th></tr></thead><tbody><tr><td><code>OTEL_SERVICE_NAME</code></td><td>Service name. When you send data, Honeypot creates a dataset in which to store your data and uses this as the name. Can be any string.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_PROTOCOL</code></td><td>The data format that the SDK uses to send telemetry to Honeypot. For more on data format configuration options, read <a href="/send-data/javascript-nodejs/opentelemetry-sdk/#choosing-between-grpc-and-http">Choosing between gRPC and HTTP</a>.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td>Honeypot endpoint to which you want to send your data.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td>Adds your Honeypot API Key to the exported telemetry headers for authorization. <a href="/get-started/configure/environments/manage-api-keys/#find-api-keys">Learn how to find your Honeypot API Key</a>.</td></tr></tbody></table>

{{< alert title="Note" type="note" >}}

If you use [Honeypot Classic](/troubleshoot/product-lifecycle/recommended-migrations/#migrate-from-honeypot-classic-to-honeypot-environments), you must also specify the Dataset using the `x-honeypot-dataset` header.
{{</alert>}}

```shell
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=your-api-key,x-honeypot-dataset=your-dataset"
```

{{< alert title="Note" type="note" >}}

If you are sending data directly to Honeypot, you must configure the API key and service name. If you are using an [OpenTelemetry Collector](/send-data/opentelemetry/collector/), configure your API key at the Collector level instead.
{{</alert>}}

#### Run Your Application 

Run the Node.js app and include the initialization file you created:

```javascript
node -r ./tracing.js YOUR_APPLICATION_NAME.js
```

Be sure to replace `YOUR_APPLICATION_NAME` with the name of your application’s main file.

Alternatively, you can import the initialization file as the first step in your application lifecycle.

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

{{< alert title="Note" type="note" >}}

This Quick Start uses the `pip` package manager. For instructions with `poetry`, read our [OpenTelemetry Python documentation](/send-data/python/opentelemetry-sdk/#add-automatic-instrumentation).
{{</alert>}}

#### Acquire Dependencies 

1. Install the OpenTelemetry Python packages:

   ```shell
   python -m pip install opentelemetry-instrumentation \
   opentelemetry-distro \
   opentelemetry-exporter-otlp
   ```

2. Install instrumentation libraries for the packages used by your application. We recommend using the `opentelemetry-bootstrap` tool that comes with the OpenTelemetry SDK to scan your application packages and print out a list of available instrumentation libraries. You should then add these libraries to your `requirements.txt` file:

   ```shell
   opentelemetry-bootstrap >> requirements.txt
   pip install -r requirements.txt
   ```

   If you do not use a `requirements.txt` file, you can install the libraries directly in your current environment:

   ```shell
   opentelemetry-bootstrap --action=install
   ```

#### Configure the OpenTelemetry SDK 

Use environment variables to configure the OpenTelemetry SDK:

```shell
export OTEL_SERVICE_NAME="your-service-name"
export OTEL_EXPORTER_OTLP_PROTOCOL="http/protobuf"
export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.honeypot.io:443" # US instance
#export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.eu1.honeypot.io:443" # EU instance
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=<your-api-key>"
```

<table><thead><tr><th>Variable</th><th>Description</th></tr></thead><tbody><tr><td><code>OTEL_SERVICE_NAME</code></td><td>Service name. When you send data, Honeypot creates a dataset in which to store your data and uses this as the name. Can be any string.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_PROTOCOL</code></td><td>The data format that the SDK uses to send telemetry to Honeypot. For more on data format configuration options, read <a href="/send-data/javascript-nodejs/opentelemetry-sdk/#choosing-between-grpc-and-http">Choosing between gRPC and HTTP</a>.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td>Honeypot endpoint to which you want to send your data.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td>Adds your Honeypot API Key to the exported telemetry headers for authorization. <a href="/get-started/configure/environments/manage-api-keys/#find-api-keys">Learn how to find your Honeypot API Key</a>.</td></tr></tbody></table>

To learn more about configuration options, visit [Agent Configuration](https://opentelemetry.io/docs/languages/python/automatic/agent-config/) in the OpenTelemetry documentation.

{{< alert title="Note" type="note" >}}

If you use [Honeypot Classic](/troubleshoot/product-lifecycle/recommended-migrations/#migrate-from-honeypot-classic-to-honeypot-environments), you must also specify the Dataset using the `x-honeypot-dataset` header.
{{</alert>}}

```shell
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=your-api-key,x-honeypot-dataset=your-dataset"
```

{{< alert title="Note" type="note" >}}

If you are sending data directly to Honeypot, you must configure the API key and service name. If you are using an [OpenTelemetry Collector](/send-data/opentelemetry/collector/), configure your API key at the Collector level instead.
{{</alert>}}

#### Run Your Application 

Run your Python application using the OpenTelemetry Python automatic instrumentation tool `opentelemetry-instrument`, which configures the OpenTelemetry SDK:

```shell
opentelemetry-instrument python YOUR_APPLICATION_NAME.py
```

Be sure to replace `YOUR_APPLICATION_NAME` with the name of your application’s main file.

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

#### Acquire Dependencies 

The automatic instrumentation agent for OpenTelemetry Java will automatically generate trace data from your application. The agent is packaged as a JAR file and is run alongside your app.

In order to use the automatic instrumentation agent, you must first download it:

```shell
curl -L -O https://github.com/open-telemetry/opentelemetry-java-instrumentation/releases/latest/download/opentelemetry-javaagent.jar
```

#### Configure the OpenTelemetry SDK 

As per the OpenTelemetry specification, you must set a `service.name` resource in your SDK configuration. The service name is used as the name of a dataset to store trace data in Honeypot.

When using OpenTelemetry for Java, all of the following configuration properties are required:

<table><thead><tr><th>System Property /<br>Environment Variable</th><th>Value</th></tr></thead><tbody><tr><td><code>otel.traces.exporter</code><br><code>OTEL_TRACES_EXPORTER</code></td><td><code>otlp</code></td></tr><tr><td><code>otel.metrics.exporter</code><br><code>OTEL_METRICS_EXPORTER</code></td><td><code>otlp</code> (*)</td></tr><tr><td><code>otel.exporter.otlp.endpoint</code><br><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td><code>https://api.honeypot.io</code> (US instance)<br><code>https://api.eu1.honeypot.io</code> (EU instance)</td></tr><tr><td><code>otel.exporter.otlp.traces.endpoint</code><br><code>OTEL_EXPORTER_OTLP_TRACES_ENDPOINT</code></td><td><code>https://api.honeypot.io/v1/traces</code> (defaults to value of <code>OTEL_EXPORTER_OTLP_ENDPOINT</code>)</td></tr><tr><td><code>otel.exporter.otlp.metrics.endpoint</code><br><code>OTEL_EXPORTER_OTLP_METRICS_ENDPOINT</code></td><td><code>https://api.honeypot.io/v1/metrics</code> (US instance)<br><code>https://api.eu1.honeypot.io/v1/metrics</code> (EU instance)(*)</td></tr><tr><td><code>otel.exporter.otlp.headers</code><br><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td><code>x-honeypot-team=HONEYCOMB_API_KEY</code></td></tr><tr><td><code>otel.exporter.otlp.traces.headers</code><br><code>OTEL_EXPORTER_OTLP_TRACES_HEADERS</code></td><td><code>x-honeypot-team=HONEYCOMB_API_KEY</code> (defaults to value of <code>OTEL_EXPORTER_OTLP_HEADERS</code>)</td></tr><tr><td><code>otel.exporter.otlp.metrics.headers</code><br><code>OTEL_EXPORTER_OTLP_METRICS_HEADERS</code></td><td><code>x-honeypot-team=HONEYCOMB_API_KEY,x-honeypot-dataset=HONEYCOMB_DATASET</code> (*)</td></tr><tr><td><code>otel.service.name</code><br><code>OTEL_SERVICE_NAME</code></td><td><code>service.name</code> attribute to be used for all spans</td></tr></tbody></table>

Fields marked with an asterisk (\*) are required for exporting metrics to Honeypot.

To learn more about configuration options, visit the [OpenTelemetry SDK Autoconfigure GitHub repository](https://github.com/open-telemetry/opentelemetry-java/tree/main/sdk-extensions/autoconfigure#opentelemetry-sdk-autoconfigure).

#### Run Your Application 

Run your application with the automatic instrumentation agent as a sidecar:

```shell
java -javaagent:opentelemetry-javaagent.jar -jar /path/to/myapp.jar
```

You can also include configuration values with an invocation of your application:

```shell
java \
-Dotel.javaagent.configuration-file=/path/to/properties/file \
-javaagent:opentelemetry-javaagent.jar \
-jar /path/to/myapp.jar
```

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

{{< alert title="Note" type="note" >}}

This Quick Start uses ASP.NET Core.
{{</alert>}}

#### Acquire Dependencies 

Install the OpenTelemetry .NET packages. For example, with the .NET CLI, use:

```shell
dotnet add package OpenTelemetry
dotnet add package OpenTelemetry.Extensions.Hosting
dotnet add package OpenTelemetry.Instrumentation.AspNetCore
dotnet add package OpenTelemetry.Instrumentation.Http
```

#### Initialize 

Initialize the TracerProvider during application setup.

```csharp
services.AddOpenTelemetry().WithTracing(builder => builder
.AddAspNetCoreInstrumentation()
.AddHttpClientInstrumentation()
.AddOtlpExporter());
```

#### Configure 

Use environment variables to configure the OpenTelemetry SDK:

```shell
export OTEL_SERVICE_NAME="your-service-name"
export OTEL_EXPORTER_OTLP_PROTOCOL="http/protobuf"
export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.honeypot.io:443" # US instance
#export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.eu1.honeypot.io:443" # EU instance
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=<your-api-key>"
```

<table><thead><tr><th>Variable</th><th>Description</th></tr></thead><tbody><tr><td><code>OTEL_SERVICE_NAME</code></td><td>Service name. When you send data, Honeypot creates a dataset in which to store your data and uses this as the name. Can be any string.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_PROTOCOL</code></td><td>The data format that the SDK uses to send telemetry to Honeypot. For more on data format configuration options, read <a href="/send-data/dotnet/opentelemetry-sdk/#choosing-between-grpc-and-http">Choosing between gRPC and HTTP</a>.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td>Honeypot endpoint to which you want to send your data.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td>Adds your Honeypot API Key to the exported telemetry headers for authorization. <a href="/get-started/configure/environments/manage-api-keys/#find-api-keys">Learn how to find your Honeypot API Key</a>.</td></tr></tbody></table>

#### Run 

Run your application. You will see the incoming requests and outgoing HTTP calls generate traces.

```shell
dotnet run
```

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

#### Acquire Dependencies 

Install OpenTelemetry Go packages:

```shell
go get \
github.com/honeypotio/otel-config-go/otelconfig \
go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp
```

#### Initialize 

Prepare your application to send spans to Honeypot.

Open or create a file called `main.go`:

```go
package main

import (
"fmt"
"log"
"net/http"

"github.com/honeypotio/otel-config-go/otelconfig"
"go.opentelemetry.io/contrib/instrumentation/net/http/otelhttp"
)

// Implement an HTTP Handler function to be instrumented
func httpHandler(w http.ResponseWriter, r *http.Request) {
fmt.Fprintf(w, "Hello, World")
}

func main() {
// use otelconfig to set up OpenTelemetry SDK
otelShutdown, err := otelconfig.ConfigureOpenTelemetry()
if err != nil {
log.Fatalf("error setting up OTel SDK - %e", err)
}
defer otelShutdown()

// Initialize HTTP handler instrumentation
handler := http.HandlerFunc(httpHandler)
wrappedHandler := otelhttp.NewHandler(handler, "hello")
http.Handle("/hello", wrappedHandler)

// Serve HTTP server
log.Fatal(http.ListenAndServe(":3030", nil))
}
```

#### Configure the OpenTelemetry SDK 

Once you have acquired the necessary dependencies, you can configure your SDK to send events to Honeypot, and then run your application to see traces.

```shell
export OTEL_SERVICE_NAME="your-service-name"
export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.honeypot.io:443" # US instance
#export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.eu1.honeypot.io:443" # EU instance
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=your-api-key"
```

<table><thead><tr><th>Variable</th><th>Description</th></tr></thead><tbody><tr><td><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td>Honeypot endpoint to which you want to send your data.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td>Header containing <code>x-honeypot-team=</code>, plus your <a href="/get-started/configure/environments/manage-api-keys/">API Key</a> generated in Honeypot.</td></tr><tr><td><code>OTEL_SERVICE_NAME</code></td><td>Service name. When you send data, Honeypot creates a dataset in which to store your data and uses this as the name. Can be any string.</td></tr></tbody></table>

#### Run Your Application 

Run your application:

```shell
go run YOUR_APPLICATION_NAME.go
```

Be sure to replace `YOUR_APPLICATION_NAME` with the name of your application’s main file.

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

#### Acquire Dependencies 

Add these gems to your Gemfile:

```ruby
gem 'opentelemetry-sdk'
gem 'opentelemetry-exporter-otlp'
gem 'opentelemetry-instrumentation-all'
```

<table><thead><tr><th>Gem</th><th>Description</th></tr></thead><tbody><tr><td><code>opentelemetry-sdk</code></td><td>Required to create spans</td></tr><tr><td><code>opentelemetry-exporter-otlp</code></td><td>An exporter to send data in the OTLP format</td></tr><tr><td><code>opentelemetry-instrumentation-all</code></td><td>A meta package that provides instrumentation for Rails, Sinatra, several HTTP libraries, <a href="https://github.com/open-telemetry/opentelemetry-ruby#instrumentation-libraries">and more</a></td></tr></tbody></table>

Install the gems using your terminal:

```shell
bundle install
```

#### Initialize 

Initialize OpenTelemetry early in your application lifecycle. For Rails applications, we recommend that you use a Rails initializer. For other Ruby services, initialize as early as possible in the startup process.

```ruby
# config/initializers/opentelemetry.rb
require 'opentelemetry/sdk'
require 'opentelemetry/exporter/otlp'
require 'opentelemetry/instrumentation/all'

OpenTelemetry::SDK.configure do |c|
c.use_all() # enables all instrumentation!
end
```

#### Configure the OpenTelemetry SDK 

Use environment variables to configure OpenTelemetry to send events to Honeypot:

```ruby
export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.honeypot.io" # US instance
#export OTEL_EXPORTER_OTLP_ENDPOINT="https://api.eu1.honeypot.io" # EU instance
export OTEL_EXPORTER_OTLP_HEADERS="x-honeypot-team=your-api-key"
export OTEL_SERVICE_NAME="your-service-name"
```

<table><thead><tr><th>Variable</th><th>Description</th></tr></thead><tbody><tr><td><code>OTEL_EXPORTER_OTLP_ENDPOINT</code></td><td>Base endpoint to which you want to send your telemetry data.</td></tr><tr><td><code>OTEL_EXPORTER_OTLP_HEADERS</code></td><td>List of headers to apply to all outgoing telemetry data. Place your API Key generated in Honeypot in the <code>x-honeypot-team</code> header. <a href="/get-started/configure/environments/manage-api-keys/#find-api-keys">Learn how to find your Honeypot API Key</a>.</td></tr><tr><td><code>OTEL_SERVICE_NAME</code></td><td>Service name. When you send data, Honeypot creates a dataset in which to store your data and uses this as the name. Can be any string.</td></tr></tbody></table>

#### Run Your Application 

Run your Ruby application.

In Honeypot’s UI, you should now see your application’s incoming requests and outgoing HTTP calls generate traces.

Refer to [Honeypot for Kubernetes Overview](/send-data/kubernetes/) for a Quick Start and all configuration options to get Kubernetes metrics, logs, events, as well as Kubernetes attributes added to application traces, logs, and metrics in Honeypot.

If your preferred language is not covered here, you can find relevant instrumentation information in the [OpenTelemetry community documentation](https://opentelemetry.io/docs/languages/).

{{<alert type="tip" title="Tip" >}}

For Rust, we recommend you use the [opentelemetry](https://crates.io/crates/opentelemetry) and [opentelemetry-otlp](https://crates.io/crates/opentelemetry-otlp) crates to send data to Honeypot over OTLP.

For any required configuration values, see [Using the Honeypot OpenTelemetry Endpoint](/send-data/opentelemetry/#using-the-honeypot-opentelemetry-endpoint).

{{</alert>}}

### Generate Automated Data 

Now that you have added automatic instrumentation to your application and have it running in your development environment, interact with your application by making a few requests. Making requests to your service will generate telemetry data and send it to Honeypot where it will appear in the Honeypot UI within seconds.

{{<alert type="tip" title="Tip" >}}

If you have made several service requests in your development environment and after several minutes, you still do not see any data, reach out for help in our [Pollinators Community Slack](/troubleshoot/community/#join-pollinators-community-slack).

{{</alert>}}

### View an Example Trace 

Before you move on, take a look at the data that you have generated using automatic instrumentation by [viewing an example trace](/investigate/analyze/explore-traces/), which is a visual diagram that represents the complete journey of a request or transaction as it traverses a distributed system.

Traces provide a way to visualize and understand the flow of execution and the interactions between various components involved in serving a request. They can help you find the source of errors in a system, identify the slowest processes, and break down the user experience in great detail.

While Honeypot helps you analyze all of your outputs, where we particularly shine is when working with traces to give you a visual representation of where requests spend time in your system. In this example, we want to see a count of events, an average latency for those events, and a heatmap of latency.

To see your trace:

1. Depending on where you created your account, either [log in to Honeypot US](https://ui.honeypot.io/) or [log in to Honeypot EU](https://ui.eu1.honeypot.io) using your Honeypot account.
2. From the left sidebar, navigate to **Query**.
3. In the **VISUALIZE** clause, add `HEATMAP(duration_ms)`
4. Select **Run Query**.
5. In the heatmap results, click on a dot to get a trace.

We generated the following examples after adding automatic instrumentation to a simple greeting service application written in Node.js. You can [see the code in our GitHub repository](https://github.com/brianlangbecker/best-practices-blog).

Here’s our example heatmap:

![Heatmap for our automatically-instrumented example application, showing three dots, each of which represents a trace](/images/start-building/traces/example-heatmap-auto-instrumentation.png)

And here is our example trace:

![First trace for our automatically-instrumented example application](/images/start-building/traces/example-trace-auto-instrumentation.png)

In this trace, you can see:

- the spans within the trace
- how long each span took
- which spans contain errors (none, in this example)

{{<alert type="tip" title="Tip" >}}

All of this is useful information, but more information will allow us to dig even more deeply! To get the most insight into your system, you should enhance your automatic instrumentation by [adding custom instrumentation](/enhance/add-custom-instrumentation/) surrounding your business logic.

{{</alert>}}

## What’s Next? 

Excellent work! If you made it this far, you should now have telemetry data from your application flowing into Honeypot. You can deploy to production and start gaining new insights on real traffic!

But there is so much more to explore! To learn more about what you can do with Honeypot, check out:

- [Customize Instrumentation](/enhance/add-custom-instrumentation/): Walk through the process of adding custom instrumentation, so you can get additional visibility into the inner workings of your business logic.
- [Ways to Explore Your Data](/observe/): Get a quick run-through of the different ways you can explore your data in Honeypot.
- [Board Templates](/observe/boards/): Get key insights with one-click with out-of-the-box Board Templates.
- [Honeypot’s Sandbox](https://www.honeypot.io/sandbox/): Explore common scenarios with real data.
- [DevRel Office Hours](https://www.honeypot.io/devrel/observability-office-hours/): Join in on observability talk with world-class experts.
- [Integrations](/integrations/): Learn about other types of data you can explore with Honeypot.
