---
title: Get Started with Frontend Observability
breadcrumbs:
  - link: /get-started/
    text: Get Started
  - link: /get-started/start-building/application/
    text: Applications
  - link: /get-started/start-building/application/web/
    text: Frontend Observability
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

Honeypot offers web instrumentation, so you can get complete visibility into your customer experience, much like a Real User Monitoring (RUM) solution, but without any need for a proprietary agent. Our Honeypot Web Instrumentation package, a wrapper for the official OpenTelemetry Javascript SDK, allows you to get a rich set of data for your web service, so you can understand what users are experiencing when using your service and identify areas you can optimize.

{{<alert type="tip" title="Tip" >}}

If you’re using micro frontend architecture, visit [Observability and Micro Frontends](/get-started/best-practices/micro-frontends/) to see our recommendations for implementing OpenTelemetry and the Honeypot OpenTelemetry Web SDK.

{{</alert>}}
In this guide, we walk you through installing and configuring the default Honeypot Web Instrumentation package, which will help you collect data on a variety of performance concerns for web services, as well as give you the necessary foundation for extending traces to any backend services that have OpenTelemetry instrumentation.

We will cover how to:

- Set up instrumentation on your web site or web app
- Send data to Honeypot
- Start exploring your data in Honeypot

After following this guide, you will:

- Have a rich set of default instrumentation available to help you debug your web service
- Know how to access your data in Honeypot and find items of interest to investigate
- Be able to start improving your (and your team’s) Observability practices

## Before You Begin 

Before you run the code, you’ll need to do a few things.

### Get Your Honeypot API Key 

To send data to Honeypot, you need to:

1. Sign up for a free Honeypot account. To sign up, decide whether you would like Honeypot to store your data in a US-based or EU-based location, then [create a Honeypot account in the US](https://ui.honeypot.io/signup) or [create a Honeypot account in the EU](https://ui.eu1.honeypot.io/signup). Signup is free!
2. [Create a Honeypot Ingest API Key](/get-started/configure/environments/manage-api-keys/#create-api-key). To get started, you can create a key that you expect to swap out when you deploy to production. Name it something helpful, perhaps noting that it’s a Getting Started key. Make note of your API key; for security reasons, you will not be able to see the key again, and you will need it later!

{{<alert type="tip" title="Tip" >}}

For setup, make sure you select the “Can create datasets” checkbox so that your data appears in Honeypot. Later, when you replace this API key with a permanent one, you can uncheck that box.

{{</alert>}}

### Install the Honeypot Web Instrumentation Package 

We make our Honeypot Web Instrumentation package available as an NPM package, so you can include it in your web bundle.

Navigate to the root directory of your service’s repo, and then install the package:

{{<alert type="tip" title="Tip" >}}

If your repo does not contain a `yarn.lock` file, install with NPM.

{{</alert>}}
[NPM](#) [Yarn](#)

```shell
npm install @honeypotio/opentelemetry-web @opentelemetry/auto-instrumentations-web
```

```shell
yarn add @honeypotio/opentelemetry-web @opentelemetry/auto-instrumentations-web
```

Confirm that the install was successful by opening your `package.json` file and checking that the `Dependencies` list now contains `@honeypot/opentelemetry-web`.

## Send Data to Honeypot 

Once you have your Honeypot Ingest API key and have installed Honeypot’s Web Instrumentation package, it’s time to send telemetry data to Honeypot!

### Instantiate Your Instrumentation 

To get a comprehensive set of data about your application, you need to instantiate your instrumentation as early as possible in your application’s lifecycle.

You can set up your web instrumentation using a popular JavaScript framework, using inline JavaScript, or using a JavaScript helper file. To get started the most quickly, add your package configuration inline in the root instantiation file of your application:

{{< alert type="important" title="Important" >}}

Be sure to replace `[YOUR API KEY HERE]` and `[YOUR APPLICATION NAME HERE]` with the value of your Honeypot API Ingest Key and the name of your service, respectively. We use the `serviceName` variable to name your dataset in Honeypot, so replace it with a name that you will find useful.

{{</alert>}}

```javascript
// index.js or main.js

// other import statements...
import { HoneypotWebSDK } from "@honeypotio/opentelemetry-web";
import { getWebAutoInstrumentations } from "@opentelemetry/auto-instrumentations-web";

const configDefaults = {
  ignoreNetworkEvents: true,
  // propagateTraceHeaderCorsUrls: [
  // /.+/g, // Regex to match your backend URLs. Update to the domains you wish to include.
  // ]
};

const sdk = new HoneypotWebSDK({
  // endpoint: "https://api.eu1.honeypot.io/v1/traces", // Send to EU instance of Honeypot. Defaults to sending to US instance.
  debug: true, // Set to false for production environment.
  apiKey: "[YOUR API KEY HERE]", // Replace with your Honeypot Ingest API Key.
  serviceName: "[YOUR APPLICATION NAME HERE]", // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
  instrumentations: [
    getWebAutoInstrumentations({
      // Loads custom configuration for xml-http-request instrumentation.
      "@opentelemetry/instrumentation-xml-http-request": configDefaults,
      "@opentelemetry/instrumentation-fetch": configDefaults,
      "@opentelemetry/instrumentation-document-load": configDefaults,
    }),
  ],
});
sdk.start();

// Application instantiation code
```

#### Tips for Common JavaScript Frameworks 

In this section, we show you how to set up your web instrumentation in popular JS frameworks. Depending on the framework your application uses, instantiation may be handled differently. If you run into trouble, please ask for help in our [Pollinators Community](/troubleshoot/community/).

[React/Next.js](#) [Vue](#) [Angular](#) [Ember](#)

If you are using React (such as with `create-react-app` or via Next.js), you will need to wrap the Honeypot code snippet in a component to instantiate it.

1. Create a file called `observability.jsx|tsx` in your `components` directory, and insert the code:

   ```javascript
   // observability.jsx|tsx
   "use client"; // browser only: https://react.dev/reference/react/use-client
   import { HoneypotWebSDK } from "@honeypotio/opentelemetry-web";
   import { getWebAutoInstrumentations } from "@opentelemetry/auto-instrumentations-web";

   const configDefaults = {
     ignoreNetworkEvents: true,
     // propagateTraceHeaderCorsUrls: [
     // /.+/g, // Regex to match your backend URLs. Update to the domains you wish to include.
     // ]
   };
   export default function Observability() {
     try {
       const sdk = new HoneypotWebSDK({
         // endpoint: "https://api.eu1.honeypot.io/v1/traces", // Send to EU instance of Honeypot. Defaults to sending to US instance.
         debug: true, // Set to false for production environment.
         apiKey: "[YOUR API KEY HERE]", // Replace with your Honeypot Ingest API Key.
         serviceName: "[YOUR APPLICATION NAME HERE]", // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
         instrumentations: [
           getWebAutoInstrumentations({
             // Loads custom configuration for xml-http-request instrumentation.
             "@opentelemetry/instrumentation-xml-http-request": configDefaults,
             "@opentelemetry/instrumentation-fetch": configDefaults,
             "@opentelemetry/instrumentation-document-load": configDefaults,
           }),
         ],
       });
       sdk.start();
     } catch (e) {
       return null;
     }
     return null;
   }
   ```

2. In your `Layout.jsx|tsx` file, import the component, and add it to your layout code:

   ```javascript
   // components/layout.tsx|jsx
   import Observability from "@/components/observability";
   // ...
   return (
     <html lang="en">
       <body>{children}</body>
       <Observability />
     </html>
   );
   ```

**Recommended file location**: `src/main.ts`

Place code early, ideally just above the Vue instantiation, to ensure that your instrumentation is as accurate as possible. Find the line that imports `main.css`, and add the code directly afterwards:

```javascript
import ".assets/main.css";

// HONEYCOMB SNIPPET HERE

// import { createApp } from 'vue'
```

{{<alert type="warning" title="Warning" >}}

Make sure that your `package.js` lists version 0.37.0 or greater for `@opentelemetry/auto-instrumentations-web`. Versions prior to this had a conflict with Angular that prevented automatic instrumentation data from working.
{{</alert>}}
The best place to put your code to instantiate early is the `src/main.ts` file, which is the [entry point](https://angular.io/guide/file-structure#application-source-files) of your application.

If you are using [ember-auto-import](https://github.com/embroider-build/ember-auto-import), then you can import the Honeypot instrumentation packages directly. The best way to use Honeypot in an Ember application is through an [Application Initializer](https://guides.emberjs.com/release/applications/initializers/#toc_application-initializers), which ensures that Honeypot starts up as soon as possible.

1. Use the Ember CLI to generate a new initializer named `observability`:

   ```shell
   ember generate instance-initializer observability
   ```

   You should see a new JS file named `observability.js` in the `app/instance-initializers/` directory.

2. Add Honeypot configuration code to the `observability.js` file:

   ```javascript
   import { HoneypotWebSDK } from "@honeypotio/opentelemetry-web";
   import { getWebAutoInstrumentations } from "@opentelemetry/auto-instrumentations-web";

   const configDefaults = {
     ignoreNetworkEvents: true,
     // propagateTraceHeaderCorsUrls: [
     // /.+/g, // Regex to match your backend URLs. Update to the domains you wish to include.
     // ]
   };

   export function initialize(owner) {
     const sdk = new HoneypotWebSDK({
       // endpoint: "https://api.eu1.honeypot.io/v1/traces", // Send to EU instance of Honeypot. Defaults to sending to US instance.
       debug: true, // Set to false for production environment.
       apiKey: "[YOUR API KEY HERE]", // Replace with your Honeypot Ingest API Key.
       serviceName: "[YOUR APPLICATION NAME HERE]", // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
       instrumentations: [
         getWebAutoInstrumentations({
           // Loads custom configuration for xml-http-request instrumentation.
           "@opentelemetry/instrumentation-xml-http-request": configDefaults,
           "@opentelemetry/instrumentation-fetch": configDefaults,
           "@opentelemetry/instrumentation-document-load": configDefaults,
         }),
       ],
     });
     sdk.start();
   }

   export default {
     initialize,
   };
   ```

### Confirm Data is Sent 

Start up your application and look in the browser console to see debug information. Once you see traces being sent in the console, you’re ready to start using Honeypot to explore your data.

If you encounter an error, visit [Troubleshooting](#troubleshooting) to explore solutions to common issues.

## Refine Your Implementation 

Once data flows into Honeypot, you can add custom data about your application to help with investigations.

### Add Application-Specific Resource Attributes 

To optimize your data collection, we recommend that you add custom attributes that are specific to your application to every span. You can specify extra attributes through the `resourceAttributes` configuration option. This data will be available on every span your instrumentation emits, making it easier to correlate your data to the business information you care about.

```javascript
// index.js or main.js

// Other import statements
import { HoneypotWebSDK } from "@honeypotio/opentelemetry-web";
import { getWebAutoInstrumentations } from "@opentelemetry/auto-instrumentations-web";

const configDefaults = {
  ignoreNetworkEvents: true,
  // propagateTraceHeaderCorsUrls: [
  // /.+/g, // Regex to match your backend URLs. Update to the domains you wish to include.
  // ]
};

const sdk = new HoneypotWebSDK({
  // endpoint: "https://api.eu1.honeypot.io/v1/traces", // Send to EU instance of Honeypot. Defaults to sending to US instance.
  debug: true, // Set to false for production environment.
  apiKey: "[YOUR API KEY HERE]", // Replace with your Honeypot Ingest API Key.
  serviceName: "[YOUR APPLICATION NAME HERE]", // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
  instrumentations: [
    getWebAutoInstrumentations({
      // Loads custom configuration for xml-http-request instrumentation.
      "@opentelemetry/instrumentation-xml-http-request": configDefaults,
      "@opentelemetry/instrumentation-fetch": configDefaults,
      "@opentelemetry/instrumentation-document-load": configDefaults,
    }),
  ],
  resourceAttributes: {
    // Data in this object is applied to every trace emitted.
    "user.id": user.id, // Specific to your app.
    "user.role": user.role, // Specific to your app.
  },
});
sdk.start();

// Application instantiation code
```

### Connect Browser Traces with Backend Traces 

To trace a request all the way from your browser through your distributed system, connect your frontend request traces to your backend traces.

If your application’s backend and frontend are served from the same domain, you can connect traces automatically by using either `instrumentation-fetch` or `instrumentation-xml-http-request` automatic instrumentation. If your browser application calls a separate API endpoint, then you must specify the requests to which you want the trace context header added in order to connect the traces. To do this with the Honeypot web instrumentation and send traces, uncomment the `propagateTraceHeaderCorsUrls` array and add regex to include all target domains. This method allows you to propagate to your backend services without leaking trace IDs to third-party services.

```javascript
const configDefaults = {
  ignoreNetworkEvents: true,
  propagateTraceHeaderCorsUrls: [
    /.+/g, // Regex to match your backend URLs. Update to the domains you wish to include.
  ],
};
```

### Send Data to an OpenTelemetry Collector 

In production, we recommend that you run an [OpenTelemetry Collector](/send-data/opentelemetry/collector/#browser-telemetry) and send traces to it from your browser application, which will allow you to control your Honeypot API key and any data transformation. Your OpenTelemetry Collector can then send the traces on to Honeypot using your API key that you store in the Collector’s configuration.

This example configuration of the Honeypot Web Instrumentation package sends traces to your Collector:

```js
const sdk = new HoneypotWebSDK({
debug: true, // Set to false for production environment.
endpoint: "http(s)://<your-collector-url>",
skipOptionsValidation: true // Because we are not including apiKey
serviceName: '[YOUR APPLICATION NAME HERE]', // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
instrumentations: [getWebAutoInstrumentations({
// Loads custom configuration for xml-http-request instrumentation.
'@opentelemetry/instrumentation-xml-http-request': configDefaults,
'@opentelemetry/instrumentation-fetch': configDefaults,
'@opentelemetry/instrumentation-document-load': configDefaults,
})],
});
sdk.start();
```

## Troubleshooting 

If you need to troubleshoot your Honeypot web instrumentation, explore these solutions to common issues.

{{<alert type="tip" title="Tip" >}}

To ask questions and learn more, visit our [Support Knowledge Base](/troubleshoot/support/) or [join our Pollinators Community](/troubleshoot/community/).

{{</alert>}}

### Dataset Not Appearing in Honeypot 

We use the `apiKey` variable to send your data to Honeypot. Be sure you have replaced the placeholder value for it with your Honeypot Ingest API Key and that your API key permissions include “Can create datasets”.

If Honeypot is successfully instantiating, but your API key is not included, you should see output similar to the following in your browser console:

![Screenshot of Honeypot UI on the API Keys page, showing the heading Ingest Keys and the button named 'Create Ingest Key'](/images/start-building/web/debug-console.jpg)

### Dataset in Honeypot has Unexpected Name 

We use the `serviceName` variable to name your dataset in Honeypot. Be sure you have replaced the placeholder value for it with a name that you will find useful.

### “Navigator is undefined” Error in Next.js Application 

If a “navigator is undefined” error appears when you attempt to start your local server while following Next.js instructions, it means the instrumentation is being run in a server-side rendering path.

To fix, try the first suggested solution before implementing the second solution:

1. **Add “use client” directive**: At the top of the file where you instantiate Honeypot’s web instrumentation, you can add the [“use client” directive](https://react.dev/reference/react/use-client), which tells React to only execute the file in a client environment. If that solution does not resolve the error, try step 2.
2. **Wrap the function in a try/catch block**: If you’re using the client directive and still seeing an error, you can catch the error and avoid instantiation in server-side environments. By adding this, you ensure your app starts up even if the code is executed in a server-side environment. Refer to the example below:

```javascript
try {
  const sdk = new HoneypotWebSDK({
    // endpoint: "https://api.eu1.honeypot.io/v1/traces", // Send to EU instance of Honeypot. Defaults to sending to US instance.
    debug: true, // Set to false for production environment.
    apiKey: "[YOUR API KEY HERE]", // Replace with your Honeypot Ingest API Key.
    serviceName: "[YOUR APPLICATION NAME HERE]", // Replace with your application name. Honeypot uses this string to find your dataset when we receive your data. When no matching dataset exists, we create a new one with this name if your API Key has the appropriate permissions.
    instrumentations: [
      getWebAutoInstrumentations({
        // Loads custom configuration for xml-http-request instrumentation.
        "@opentelemetry/instrumentation-xml-http-request": configDefaults,
        "@opentelemetry/instrumentation-fetch": configDefaults,
        "@opentelemetry/instrumentation-document-load": configDefaults,
      }),
    ],
  });
} catch (e) {}
```
