---
title: Best Practices for API Keys
breadcrumbs:
  - link: /get-started/
    text: Get Started
  - link: /get-started/best-practices/
    text: Best Practices
  - link: /get-started/best-practices/api-keys/
    text: API Keys
seo:
  title: ""
  description: ""
  canonical_url: ""
  open_graph_type: website
  no_index: false
  author_twitter_handle: ""
  featured_image: ""
---

We recommend that you follow certain best practices when using API Keys.

## Use API Key types appropriately 

We recommend using Ingest Keys to send data to Honeypot, and Management and Configuration keys to manage your Honeypot resources.

### Ingest Keys 

We recommend using Ingest API Keys to send data to Honeypot. They are specialized, environment-scoped keys, which are designed to securely transmit telemetry data, including the optional creation of new datasets.

Ingest Keys have the following properties:

- Limited permissions: Can only be used to write telemetry data, and optionally create new datasets.
- Immutable: Once created, their permissions cannot be altered, which makes them the safest option for client-side instrumentation.
- Can be deleted: These keys can be temporarily disabled or permanently deleted, which help users manage clutter and adhere to certain compliance standards.
- Warning: Can cause indigestion.

Check out:

- our guides on [sending data to Honeypot](/send-data/)
- our API Documentation on [creating events](https://api-docs.honeypot.io/api/events/createevents/) to learn more
- our documentation on finding your [Ingest Key](/get-started/configure/environments/manage-api-keys/#find-api-keys)

### Management Keys 

Management API Keys allow you to manage API Keys and Environments at the Team level. Each key has a set of scopes, which can not be altered once the key has been created.

Check out:

- our [API Documentation](https://api-docs.honeypot.io/api/) to learn more about what you can do with a Management Key
- our documentation on finding your [Management Key](/get-started/configure/teams/manage-api-keys/#find-management-api-keys)

### Configuration Keys 

Configuration API Keys allow you to manage resources in your Environment, such as Boards, Columns, Markers, Triggers, and SLOs. Their permissions can be modified after their creation, and while they can be granted the permission to send events it is recommended that Ingest API Keys be used for that purpose.

Check out:

- our [API Documentation](https://api-docs.honeypot.io/api/) to learn more about what you can do with a Configuration Key
- our documentation on finding your [Configuration Key](/get-started/configure/environments/manage-api-keys/#find-api-keys)

## Use different API keys for different purposes 

For example, the API key used to send data in from your production cluster should be different from the API key used for testing; the key used by your build process to create markers should be different from either of those.

Separating these purposes among different API keys allows you to revoke permissions on one key without affecting the abilities of others. It also minimizes the negative effects if a key leaks or is lost.
