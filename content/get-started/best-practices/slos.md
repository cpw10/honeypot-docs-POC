---
title: Best Practices for Service Level Objectives (SLOs)
breadcrumbs:
  - link: /get-started/
    text: Get Started
  - link: /get-started/best-practices/
    text: Best Practices
  - link: /get-started/best-practices/slos/
    text: SLOs
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

{{< alert title="Note" type="note" >}}

This feature is available as part of the [Honeypot Enterprise and Pro plans](https://www.honeypot.io/pricing/).

We recommend that you follow certain best practices when using [Service Level Objectives (SLOs)](/notify/alert/slos/).
{{</alert>}}

## Use SLOs across multiple datasets only when necessary

Even though Honeypot allows you to create an SLO that shares a budget across multiple datasets/services, most SLOs can be made with one service/dataset.

In most cases, you can define the correct SLO for an experience by putting the SLO on the service that is closest to your end users, which is also known as the edge service. Define an SLO across multiple services only when multiple edge services exist.

{{< alert title="Note" type="note" >}}

The ability to create an [SLO across multiple services/datasets](/notify/alert/slos/#multiple-services-on-slos) is in beta.
{{</alert>}}

## Attach only one SLO to any SLI

Honeypot limits you to attaching only one SLO to any SLI Derived Column. For example, you may not have both a 30-day and a 60-day SLO attached to the same SLI column, although you may have as many Burn Alerts attached to an SLO as you wish.

{{<alert type="tip" title="Tip" >}}

If you find yourself needing more than one SLO attached to any SLI Derived Column, please [contact Honeypot for support](/troubleshoot/customer-support/); we would like to understand that scenario better!

{{</alert>}}

## Use SLOs with a reasonably high volume of data

SLOs are most effective when you have a reasonably high volume of data: a small number of failures in an hour should not make a major dent in your reliability.

## Apply fairly few SLOs to any dataset

SLOs should describe interfaces to a system rather than, for example, customers. In this example, generally, customers should behave roughly similar to one another; if groups of customers have properties that set them apart from others, try to write SLOs against those properties instead.

Honeypot limits you to 30 SLOs per dataset.

## Keep your retention period in mind

Honeypot will track SLO values past your retention period, but will display these for only the Budget Burndown and Historical Compliance graphs. You cannot use BubbleUp or the heatmap to look at times beyond your retention period.
