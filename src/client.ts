import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { Analysislogexports } from "./resources/analysislogexports.js";
import { AnalysisruleApi } from "./resources/analysisrule-api.js";
import { Analysistemplates } from "./resources/analysistemplates.js";
import { Changerequests } from "./resources/changerequests.js";
import { Collaborations } from "./resources/collaborations.js";
import { ConfiguredTables } from "./resources/configured-tables.js";
import { Configuredaudiencemodelassociations } from "./resources/configuredaudiencemodelassociations.js";
import { Configuredtableassociations } from "./resources/configuredtableassociations.js";
import { Idmappingtables } from "./resources/idmappingtables.js";
import { Idnamespaceassociations } from "./resources/idnamespaceassociations.js";
import { Intermediatetables } from "./resources/intermediatetables.js";
import { Memberships } from "./resources/memberships.js";
import { Operations } from "./resources/operations.js";
import { Privacybudgettemplates } from "./resources/privacybudgettemplates.js";
import { ProtectedQueries } from "./resources/protected-queries.js";
import { Protectedjobs } from "./resources/protectedjobs.js";
import { Tags } from "./resources/tags.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS Clean Rooms Service. 3 operation(s).
 */
export class AmazonCleanRoomsClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #analysislogexports?: Analysislogexports;
  #analysisruleApi?: AnalysisruleApi;
  #analysistemplates?: Analysistemplates;
  #changerequests?: Changerequests;
  #collaborations?: Collaborations;
  #configuredTables?: ConfiguredTables;
  #configuredaudiencemodelassociations?: Configuredaudiencemodelassociations;
  #configuredtableassociations?: Configuredtableassociations;
  #idmappingtables?: Idmappingtables;
  #idnamespaceassociations?: Idnamespaceassociations;
  #intermediatetables?: Intermediatetables;
  #memberships?: Memberships;
  #operations?: Operations;
  #privacybudgettemplates?: Privacybudgettemplates;
  #protectedQueries?: ProtectedQueries;
  #protectedjobs?: Protectedjobs;
  #tags?: Tags;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_CLEAN_ROOMS_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonCleanRoomsClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get analysislogexports(): Analysislogexports {
    return (this.#analysislogexports ??= new Analysislogexports(this.#rawClient, this.#servers, this.#auth));
  }

  get analysisruleApi(): AnalysisruleApi {
    return (this.#analysisruleApi ??= new AnalysisruleApi(this.#rawClient, this.#servers, this.#auth));
  }

  get analysistemplates(): Analysistemplates {
    return (this.#analysistemplates ??= new Analysistemplates(this.#rawClient, this.#servers, this.#auth));
  }

  get changerequests(): Changerequests {
    return (this.#changerequests ??= new Changerequests(this.#rawClient, this.#servers, this.#auth));
  }

  get collaborations(): Collaborations {
    return (this.#collaborations ??= new Collaborations(this.#rawClient, this.#servers, this.#auth));
  }

  get configuredTables(): ConfiguredTables {
    return (this.#configuredTables ??= new ConfiguredTables(this.#rawClient, this.#servers, this.#auth));
  }

  get configuredaudiencemodelassociations(): Configuredaudiencemodelassociations {
    return (this.#configuredaudiencemodelassociations ??= new Configuredaudiencemodelassociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get configuredtableassociations(): Configuredtableassociations {
    return (this.#configuredtableassociations ??= new Configuredtableassociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get idmappingtables(): Idmappingtables {
    return (this.#idmappingtables ??= new Idmappingtables(this.#rawClient, this.#servers, this.#auth));
  }

  get idnamespaceassociations(): Idnamespaceassociations {
    return (this.#idnamespaceassociations ??= new Idnamespaceassociations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get intermediatetables(): Intermediatetables {
    return (this.#intermediatetables ??= new Intermediatetables(this.#rawClient, this.#servers, this.#auth));
  }

  get memberships(): Memberships {
    return (this.#memberships ??= new Memberships(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get privacybudgettemplates(): Privacybudgettemplates {
    return (this.#privacybudgettemplates ??= new Privacybudgettemplates(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get protectedQueries(): ProtectedQueries {
    return (this.#protectedQueries ??= new ProtectedQueries(this.#rawClient, this.#servers, this.#auth));
  }

  get protectedjobs(): Protectedjobs {
    return (this.#protectedjobs ??= new Protectedjobs(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }
}
