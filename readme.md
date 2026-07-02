# Mocha hanging since cds v1

## Problem 
Test runner is hanging when executing my test pipeline. 

The problem started with cds v1, before that the same scripts worked. 

## to reproduce
1. Clone repo
2. Run `npm i`
3. Run `npm test`
4. -> Test hangs.


## Notes
I distilled the problem into a reproducible, simple example that is similar to my test case in the pipeline. 

## Versions
 | Package              | Version | Location                                   |
 | -------------------- | ------- | ------------------------------------------ |
 | @sap/cds-dk (global) | 10.0.3  | /opt/homebrew/lib/node_modules/@sap/cds-dk |
 | @sap/cds             | 10.0.3  | ./node_modules/@sap/cds                    |
 | @sap/cds-compiler    | 7.0.1   | ./node_modules/@sap/cds-compiler           |
 | @sap/cds-fiori       | 2.3.0   | ./node_modules/@sap/cds-fiori              |
 | @cap-js/cds-test     | 1.0.1   | ./node_modules/@cap-js/cds-test            |
 | @cap-js/db-service   | 3.0.1   | ./node_modules/@cap-js/db-service          |
 | @cap-js/sqlite       | 3.0.2   | ./node_modules/@cap-js/sqlite              |
 | cds.home             |         | ./node_modules/@sap/cds                    |
 | cds.root             |         | ~/dev/MartinStenzig/cds-bug-15             |
 | npm root -l          |         | ./node_modules                             |
 | npm root -g          |         | /opt/homebrew/lib/node_modules             |
 | Node.js              | 26.0.0  | /opt/homebrew/Cellar/node/26.0.0/bin/node  |


