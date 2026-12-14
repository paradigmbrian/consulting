import type {
  Business,
  SourceJob,
  ToolTarget,
  ToolMapping,
  Reconciliation,
  SyncSummary,
  ResultsSummary,
  AiStep,
  AiReasoning,
} from "./types";

export const business: Business = {
  name: "Voltline Electric",
  service: "Electrical contractor: panel upgrades, EV charger installs, outlet and lighting work",
  context:
    "The office entered every job in Housecall Pro, then typed the same customer and invoice into QuickBooks. About six minutes a job, and a name spelled two ways made the same customer twice.",
};

export const job: SourceJob = {
  customer: "R. Castillo",
  address: "2214 Pecan Hollow Dr",
  service: "EV charger install, 240V circuit",
  price: "$1,150",
  date: "Thu, Jul 16, 9 to 11 AM",
  phone: "(512) 555-0148",
};

export const tools: ToolTarget[] = [
  { name: "QuickBooks customer", kind: "Who gets the bill" },
  { name: "QuickBooks invoice", kind: "What the job cost" },
];

export const mappings: ToolMapping[] = [
  {
    toolName: "QuickBooks customer",
    kind: "Who gets the bill",
    fields: [
      { label: "Name", value: "R. Castillo" },
      { label: "Billing address", value: "2214 Pecan Hollow Dr" },
      { label: "Phone", value: "(512) 555-0148" },
      { label: "Job number", value: "#4127" },
    ],
  },
  {
    toolName: "QuickBooks invoice",
    kind: "What the job cost",
    fields: [
      { label: "Customer", value: "R. Castillo" },
      { label: "Line", value: "EV charger install, 240V circuit" },
      { label: "Amount", value: "$1,150.00" },
      { label: "Job date", value: "Jul 16" },
      { label: "Memo", value: "Job #4127. Electrician: Marcus" },
      { label: "Status", value: "Draft. Not sent." },
    ],
  },
];

export const reconciliation: Reconciliation = {
  duplicateFound: true,
  existingLabel: "Possible match in QuickBooks: Rosa Castillo, panel upgrade last year",
  matchReason:
    "Same address as the job. The name is spelled a different way and the phone number is new. That is not a sure match, so a person decides.",
  conflicts: [
    {
      field: "Name",
      incoming: "R. Castillo",
      existing: "Rosa Castillo",
      resolution: "Flagged for the office. Dana picked the customer already in QuickBooks.",
    },
    {
      field: "Phone",
      incoming: "(512) 555-0148",
      existing: "(512) 555-0132",
      resolution: "Flagged for the office. Dana kept the new number and left the old one in the notes.",
    },
  ],
  note: "Nothing was saved until Dana chose. The job went onto Rosa Castillo, and QuickBooks did not get a second customer named R. Castillo.",
};

export const syncResult: SyncSummary = {
  headline: "Saved to QuickBooks",
  rows: [
    { toolName: "QuickBooks customer", detail: "Rosa Castillo updated. No second customer made." },
    { toolName: "QuickBooks invoice", detail: "Draft invoice #1043 for $1,150.00. Not sent." },
  ],
  note: "One entry in Housecall Pro. Two correct records in QuickBooks. Nobody typed it twice, and the office still sends the invoice.",
};

export const results: ResultsSummary = {
  toolsSynced: 2,
  fieldsMapped: "10",
  duplicatesPrevented: "3",
  timeSaved: "About 6 hours",
  takeaway:
    "This is a made-up month for a made-up shop. Voltline entered 64 jobs in Housecall Pro, and all 64 reached QuickBooks as a customer and a draft invoice. At about six minutes of retyping a job, that is about 6 hours back for the office. Three jobs looked like a customer already on file, so they waited for Dana to decide. The prices are the ones the office entered. The automation copies them and changes nothing.",
};

export const aiReasoning: Record<AiStep, AiReasoning> = {
  map: {
    step: "map",
    title: "AI: copying the job for QuickBooks",
    lines: [
      "Reading the job the office entered: customer, address, work, price, date, phone.",
      "Laying out a customer record from the name, address and phone.",
      "Laying out a draft invoice with the same work and the same price.",
      "Adding the job number and the electrician to the invoice memo.",
      "Changing no price and no wording. Nothing is saved yet.",
    ],
  },
  reconcile: {
    step: "reconcile",
    title: "AI: checking for a customer already on file",
    lines: [
      "Before saving anything, looking in QuickBooks for this customer.",
      "No customer named R. Castillo. But Rosa Castillo has the same address.",
      "The phone number is different, so this is not a sure match.",
      "Not guessing. Holding the job and flagging both records for the office.",
      "Dana decides which customer and which phone number to keep.",
    ],
  },
};
