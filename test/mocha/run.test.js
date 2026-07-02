// !!! Flag to enable test output for debugging purposes. Remove or set to false to disable again. !!!
//process.env.CDS_TEST_SILENT = false;

import cds from "@sap/cds";

const __dirname = new URL('./../..', import.meta.url).pathname;

const { GET, POST, PATCH, expect, defaults } = cds.test(__dirname)
defaults.auth = { username: 'alice' }
defaults.path = '/odata/v4/admin'

async function getRunID(runName) {
    const response = await POST(`/Runs`, { name: runName });
    return response.data.ID;
}



describe("Event Log Handler", () => {




    it('should be able to receive an Run entry 2.', async () => {

        // Create a sample run
        //const runID = await getRunID('Basic Run 1');
        const runID = await getRunID('addEventLog - Standard Request Run');

        const runExample = {
            ID: runID,
            name: 'runID',
            description: 'Test Basic Functionality'
        };

        // Send a request to add a run entry
        const response = await PATCH(`/Runs(${runID})`, runExample);
        // Verify the response
        expect(response.status).to.equal(200);
        expect(response.data).to.have.property('name', runExample.name);
        expect(response.data).to.have.property('description', runExample.description);
    })


})