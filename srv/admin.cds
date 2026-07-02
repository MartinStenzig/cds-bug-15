using { ao.bug as ao } from '../db/model';

service AdminService {
    entity Runs as projection on ao.Run;
}