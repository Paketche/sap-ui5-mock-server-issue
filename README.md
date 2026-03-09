## Application Details
|               |
| ------------- |
|**Generation Date and Time**<br>Mon Mar 09 2026 15:13:03 GMT+0200 (Eastern European Standard Time)|
|**App Generator**<br>SAP Fiori Application Generator|
|**App Generator Version**<br>1.18.2-pre-20250624072513-a8aac7e59.0|
|**Generation Platform**<br>Visual Studio Code|
|**Template Used**<br>List Report Page V4|
|**Service Type**<br>Local Cap|
|**Service URL**<br>http://localhost:4004/odata/v4/MyService/|
|**Module Name**<br>project1|
|**Application Title**<br>App Title|
|**Namespace**<br>|
|**UI5 Theme**<br>sap_horizon|
|**UI5 Version**<br>1.145.0|
|**Enable Code Assist Libraries**<br>False|
|**Enable TypeScript**<br>False|
|**Add Eslint configuration**<br>False|
|**Main Entity**<br>Parent|
|**Navigation Entity**<br>children|

## project1

An SAP Fiori application with mock server support.

## Setup

1. Install dependencies:
```bash
npm install
```

## Running the Mock Server

Start the UI5 server with the SAP FE mock server:
```bash
npm start
```

The server will run on http://localhost:8080

The Fiori app will be available at: http://localhost:8080/index.html

## Testing Draft Operations

In a separate terminal, run the test script:
```bash
npm run test-draft
```

This script will:
1. Edit a Parent entity (enter draft mode)
2. Verify the draft parent exists
3. Create a new child entity
4. Delete the child entity
5. Get the parent entity
6. Activate the draft

## Mock Data

- **5 Parent records** with IDs and names
- **11 Child records** linked to parents via `parent_ID`

Files:
- `webapp/localService/metadata.xml` - OData V4 service metadata with draft support
- `webapp/localService/mockdata/Parent.json` - Parent mock data
- `webapp/localService/mockdata/Child.json` - Child mock data

## Configuration

Mock server is configured in `ui5.yaml`:
- URL path: `/odata/v4/MyService`
- Metadata: `./webapp/localService/metadata.xml`
- Mock data: `./webapp/localService/mockdata`
- Auto-generate missing data: enabled

#### Pre-requisites:

1. Active NodeJS LTS (Long Term Support) version and associated supported NPM version.  (See https://nodejs.org)

# sap-ui5-mock-server-issue
# sap-ui5-mock-server-issue
