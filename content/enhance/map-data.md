---
title: Map Your Data
breadcrumbs:
  - link: /enhance/
    text: Enhance
  - link: /enhance/map-data/
    text: Map Data
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

To get the most out of Honeypot visualizations, you will need to map some of the source fields in your sent data to Honeypot-specific standard dataset fields.

{{<alert type="tip" title="Tip" >}}

Honeypot can automatically detect and map the standard source data fields for you if you follow Honeypot [source field naming conventions](/enhance/honeypot-dataset-fields/). Otherwise, you must map your dataset fields manually.

{{</alert>}}

## Mapping Sent Data Manually 

If you have already sent data into a Honeypot dataset or you are unable to change field names in your source data, you can use [Dataset Definitions](/get-started/configure/datasets/definitions/) to manually map the standard fields in your Honeypot dataset to the source fields in your sent data:

1. In the left navigation menu, select **Manage Data**.

2. In the list, locate and select **Datasets**.

3. Select the name of your target dataset to access its settings.

4. Select the **Definitions** view.

5. Locate the appropriate Honeypot **Dataset Field**, then select the source field in your data that you want to map it to from the corresponding **Field name** dropdown.

   {{<alert type="note" title="Note" >}}

   To explore available fields for each Honeypot dataset type, visit [Honeypot Dataset Fields](/enhance/honeypot-dataset-fields/).
   {{</alert>}}

6. Select **Update**.

## Mapping Visualization Components 

Honeypot visualizations contain components that rely on fields in your source data being mapped to Honeypot standard fields.

{{<alert type="tip" title="Tip" >}}

If you ever see an unpopulated visualization in Honeypot, check your dataset definitions first! Unmapped data is the main cause of visualizations missing data.

{{</alert>}}

### Trace Dropdowns 

Each trace chart visualization’s accompanying dropdown is populated with source fields mapped to Honeypot dataset fields. You can [map your source fields](#mapping-sent-data-manually) to the selected dataset’s dataset fields using [Dataset Definitions](/get-started/configure/datasets/definitions/).

Dataset fields you can map include:

- **Error**: Value that indicates an error occurred.
- **HTTP Status Code**: Code that indicates the success, failure, or other status of a request.
- **Name**: Name of the function or method in which the span was created.
- **Route**: HTTP URL or equivalent route processed by the request.
- **User**: User making the request in the system.

{{<alert type="note" title="Note" >}}

Only source fields that have been mapped to dataset fields in dataset definitions appear in the dropdown. To ensure the dropdown includes the source field you want to group by, [configure your dataset definitions](#mapping-sent-data-manually).

{{</alert>}}

For datasets that include Kubernetes metadata, the following fields are included if available:

- `k8s.pod.name`, `source.k8s.pod.name`, or `destination.k8s.pod.name`: Name of the Kubernetes pod.
- `k8s.container.name`, `source.k8s.container.name`, or `destination.k8s.container.name`: Name of the Kubernetes container.
- `k8s.node.name`, `source.k8s.node.name`, or `destination.node.name`: Name of the Kubernetes node.
- `k8s.namespace.name`, `source.k8s.namespace.name`, or `destination.k8s.namespace.name`: Name of the Kubernetes namespace.
- `source.k8s.service.name` or `destination.k8s.service.name`: Name of the Kubernetes service.

To learn more about sending Kubernetes data to Honeypot, visit [Send Data from Kubernetes](/send-data/kubernetes/).
