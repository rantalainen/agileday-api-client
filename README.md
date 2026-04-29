# agileday-api-client

**AgiledayApiClient** is a third party [agileday API](https://api.agileday.io/) client for NodeJS. It is a wrapper around an API client that has been [automatically generated](https://www.npmjs.com/package/swagger-typescript-api) using the [OpenAPI schema](https://api.agileday.io/openapi.yaml) provided by agileday.

## Installation

Add to project's package.json:

```
npm install @rantalainen/agileday-api-client
```

### Import

```javascript
import { AgiledayApiClient } from '@rantalainen/agileday-api-client';
```

## Setup client with options

In order to obtain an API key, please contact agileday Support. An API key is needed to access all API functions.

```javascript
const agiledayClient = new AgiledayApiClient(
  {
    bearerToken: 'token'
  },
  {
    baseURL: 'https://demo.agileday.io/api'
  }
);
```

Available methods can be found in the [API documentation](https://api.agileday.io/).

## Resources

- Agileday: https://agileday.com/
- Agileday Developer Guide: https://api.agileday.io/
