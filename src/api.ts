/* eslint-disable */
/* tslint:disable */
// @ts-nocheck
/*
 * ---------------------------------------------------------------
 * ## THIS FILE WAS GENERATED VIA SWAGGER-TYPESCRIPT-API        ##
 * ##                                                           ##
 * ## AUTHOR: acacode                                           ##
 * ## SOURCE: https://github.com/acacode/swagger-typescript-api ##
 * ---------------------------------------------------------------
 */

type UtilRequiredKeys<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/** The type of authority recognizing this holiday */
export enum HolidayAuthority {
  Federal = "federal",
  National = "national",
  Bank = "bank",
  Provincial = "provincial",
  State = "state",
  Observance = "observance",
  Regional = "regional",
  Municipal = "municipal",
  Company = "company",
}

/** Timesheet status */
export enum TimecardStatus {
  NEW = "NEW",
  SAVED = "SAVED",
  SUBMITTED = "SUBMITTED",
  CHANGE_REQUESTED = "CHANGE_REQUESTED",
  APPROVED = "APPROVED",
}

/**
 * Permission level for time reporting. These permissions control who can report time to projects.
 *
 * **ANYONE**: Any employee can report time to the project, regardless of contract status. Employee date restrictions (start/end dates) still apply.
 *
 * **ONLY_CONTRACTED**: Only employees who have an active contract (reservation) with the project can report time. Employee date restrictions still apply.
 *
 * **ONLY_CONTRACTED_WITH_ALLOCATION**: Only contracted employees can report time, and only within their allocation period (reservation start/end dates). Employee date restrictions also apply. The effective reporting window is the intersection of employee dates and allocation dates.
 *
 * **NO_ONE**: No one can report time to the project, regardless of contract status or other permissions.
 *
 * **Permission Resolution Order:**
 * 1. Project-level override (if set on the project) - highest priority
 * 2. Role-specific permission (if employee has matching accessRole)
 * 3. Global permission (accessRole = null) - lowest priority
 *
 * **Additional Restrictions (always enforced):**
 * - Disabled employees cannot report time
 * - Cannot report time before employee start date
 * - Cannot report time after employee end date
 * - For EXTERNAL/INTERNAL projects: Cannot report to projects in STAGING or FINISHED stage
 *
 * **Administrator Bypass:**
 * Users with hr_admin role bypass all permission checks and can report time regardless of restrictions.
 */
export enum TimeReportingPermissionEnum {
  ANYONE = "ANYONE",
  ONLY_CONTRACTED = "ONLY_CONTRACTED",
  ONLY_CONTRACTED_WITH_ALLOCATION = "ONLY_CONTRACTED_WITH_ALLOCATION",
  NO_ONE = "NO_ONE",
}

/** The default state of the time card when the time card is empty */
export enum EmptyTimeCardDefaultState {
  ContractedProjects = "contractedProjects",
  Empty = "empty",
}

/** The work type of the opening */
export enum WorkTypeEnum {
  HYBRID = "HYBRID",
  OFFSITE = "OFFSITE",
  ONSITE = "ONSITE",
}

/**
 * The type of organizational entity that a managerial position can target.
 * Determines where this position can be assigned.
 */
export enum ManagerialPositionOfEnum {
  BusinessUnit = "businessUnit",
  Company = "company",
  Team = "team",
  Project = "project",
  Opportunity = "opportunity",
  Employee = "employee",
}

/** Color of the label for UI display */
export enum LabelColor {
  GREEN = "GREEN",
  BLUE = "BLUE",
  PINK = "PINK",
  PURPLE = "PURPLE",
  ORANGE = "ORANGE",
  RED = "RED",
  GREY = "GREY",
}

/** Type of label - global labels are visible to all users, staffing labels are visible only to admin-level roles */
export enum LabelType {
  Global = "global",
  Staffing = "staffing",
}

/**
 * Experience category.
 * - WORK: paid roles outside Agileday-tracked projects.
 * - PROJECT: project history (may carry extra detail fields).
 * - EDUCATION: degrees, certificates, schools.
 * - TRAINING: courses, workshops.
 */
export enum ExperienceTypeV2 {
  WORK = "WORK",
  PROJECT = "PROJECT",
  EDUCATION = "EDUCATION",
  TRAINING = "TRAINING",
}

/** Lifecycle status of the CV. PRIMARY is the employee's main CV for the given language. */
export enum CvStatus {
  DRAFT = "DRAFT",
  PUBLISHED = "PUBLISHED",
  PRIMARY = "PRIMARY",
}

/** Company size category. Only present for callers with write access. */
export enum CompanySize {
  FREELANCER = "FREELANCER",
  SMALL = "SMALL",
  MEDIUM = "MEDIUM",
  LARGE = "LARGE",
}

/** Whether a company is currently usable. Defaults to ACTIVE on create. Only present for callers with write access. */
export enum CompanyStatus {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}

/** Company type */
export enum CompanyType {
  SUBSIDIARY = "SUBSIDIARY",
  AFFILIATE = "AFFILIATE",
  MAIN = "MAIN",
  PARTNER = "PARTNER",
}

/** The allocation mode of the opening */
export enum AllocationModeEnum {
  Allocation1 = "allocation",
  Hours = "hours",
  Workdays = "workdays",
}

/** The interval to freeze the time card (month or week) */
export enum FreezeInterval {
  Month = "month",
  Week = "week",
}

/** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
export enum SubcontractorVisibility {
  HIDDEN = "HIDDEN",
  ALL = "ALL",
  PARTNER = "PARTNER",
  SELECTED_PARTNER = "SELECTED_PARTNER",
  SUBCONTRACTOR = "SUBCONTRACTOR",
}

export interface VisaInfo {
  /** The category of visa held (Business, Work, Dependent, etc.) */
  visaType: string;
  /** Current state of the visa (Active, Pending, Expired) */
  visaStatus: string;
  /** The unique identifier for the visa */
  visaIdNumber?: string | null;
  /**
   * When the visa will expire
   * @format date
   */
  visaExpiryDate?: string | null;
}

export interface WorkPermitInfo {
  /** Category of work authorization (Temporary, Permanent, etc.) */
  workPermitType: string;
  /** Current state of the work permit */
  workPermitStatus: string;
  /** The unique identifier for the work permit */
  workPermitIdNumber?: string | null;
  /**
   * When the work permit will expire
   * @format date
   */
  workPermitExpiryDate?: string | null;
}

export interface AbroadInfo {
  /** @format uuid */
  employeeId: string;
  /** Employee's country of origin/permanent residence */
  homeCountry: string | null;
  /** Country where the employee is currently working */
  hostCountry: string | null;
  /**
   * Start date of the international assignment
   * @format date
   */
  assignmentStartDate: string | null;
  /**
   * End date of the international assignment
   * @format date
   */
  assignmentEndDate?: string | null;
  /** Additional notes about the assignment */
  notes?: string | null;
  visaInfo?: VisaInfo | null;
  workPermitInfo?: WorkPermitInfo | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface VisaInfoUpdateRequest {
  /** The category of visa held (Business, Work, Dependent, etc.) */
  visaType?: string | null;
  /** Current state of the visa (Active, Pending, Expired) */
  visaStatus?: string | null;
  /** The unique identifier for the visa */
  visaIdNumber?: string | null;
  /**
   * When the visa will expire
   * @format date
   */
  visaExpiryDate?: string | null;
}

export interface WorkPermitInfoUpdateRequest {
  /** Category of work authorization (Temporary, Permanent, etc.) */
  workPermitType?: string | null;
  /** Current state of the work permit */
  workPermitStatus?: string | null;
  /** The unique identifier for the work permit */
  workPermitIdNumber?: string | null;
  /**
   * When the work permit will expire
   * @format date
   */
  workPermitExpiryDate?: string | null;
}

export interface AbroadInfoUpdateRequest {
  /** Employee's country of origin/permanent residence */
  homeCountry?: string | null;
  /** Country where the employee is currently working */
  hostCountry?: string | null;
  /**
   * Start date of the international assignment
   * @format date
   */
  assignmentStartDate?: string | null;
  /**
   * End date of the international assignment
   * @format date
   */
  assignmentEndDate?: string | null;
  /** Additional notes about the assignment */
  notes?: string | null;
  visaInfo?: VisaInfoUpdateRequest | null;
  workPermitInfo?: WorkPermitInfoUpdateRequest | null;
}

export interface AbsenceRequestComment {
  /**
   * The ID of the comment
   * @format uuid
   */
  id: string;
  /**
   * The ID of the comment author
   * @format uuid
   */
  authorId: string;
  /** The name of the comment author */
  authorName: string;
  /**
   * The ID of the author's avatar file
   * @format uuid
   */
  authorAvatarFileId?: string;
  /** The comment text */
  comment: string;
  /**
   * When the comment was created
   * @format date-time
   */
  createdAt: string;
  /**
   * When the comment was last updated
   * @format date-time
   */
  updatedAt: string;
}

export type AbsenceRequestResponseData = AbsenceRequestBase & {
  /**
   * The ID of the reservation
   * @format uuid
   */
  reservationId: string;
  /** The name of the employee who is requesting the absence */
  employeeName: string;
  /**
   * The ID of the employee's avatar file
   * @format uuid
   */
  employeeAvatarFileId?: string;
  /** The name of the absence type (from the absence project) */
  absenceTypeName: string;
  /**
   * The ID of the approver (employee's supervisor)
   * @format uuid
   */
  approverId?: string;
  /** The name of the approver (employee's supervisor) */
  approverName?: string;
  /**
   * The ID of the approver's avatar file
   * @format uuid
   */
  approverAvatarFileId?: string;
  /**
   * The number of working days in the absence period
   * @format int32
   */
  workingDays: number;
  /** The status of the absence request */
  status: "pending" | "approved" | "changes_requested";
  /** Whether the current user can approve this absence request */
  canApprove: boolean;
  /** All comments on this absence request */
  comments?: AbsenceRequestComment[];
};

export interface AbsenceRequestBase {
  /**
   * The ID of the employee who is requesting the absence
   * @format uuid
   */
  employeeId: string;
  /**
   * The ID of the absence request
   * @format uuid
   */
  absenceId: string;
  /**
   * The start date of the absence request
   * @format date
   */
  startDate: string;
  /**
   * The end date of the absence request
   * @format date
   */
  endDate: string;
  /**
   * The allocation percentage (1-100) of the absence request. Required when allocationMode is 'allocation'
   * @format int32
   * @min 1
   * @max 100
   */
  allocation?: number;
  /**
   * The hours allocated for the absence request. Required when allocationMode is 'hours'
   * @format float
   * @min 0
   */
  hours?: number;
  /** The allocation mode of the absence request */
  allocationMode: "allocation" | "hours";
  /**
   * The description of the absence request
   * @maxLength 10000
   */
  description?: string;
  /**
   * Optional comment from the employee when creating the absence request
   * @maxLength 10000
   */
  comment?: string;
}

export interface PaginationInfo {
  /** Current page number */
  page: number;
  /** Number of items per page */
  pageSize: number;
  /** Total number of pages */
  totalPages: number;
  /** Total number of items */
  totalItems: number;
  /** Whether there is a next page */
  hasNext: boolean;
  /** Whether there is a previous page */
  hasPrevious: boolean;
}

export interface Error {
  /** Error message */
  error?: string;
}

export interface AbsenceResponse {
  /** @format uuid */
  id?: string;
  /** The external ID of the absence */
  externalId?: string;
  /** The name of the absence */
  name?: string;
  /** The description of the absence */
  description?: string;
  /** The language of the absence */
  language?: string;
  /** The segment of the absence */
  segment?: string;
  /**
   * The date and time the absence was created
   * @format date-time
   */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  labels?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  businessUnit?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  company?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  customer?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  manager?: {
    /** @format uuid */
    id?: string;
    name?: string;
    email?: string;
  };
  parentTeam?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  duration?: {
    startDate?: string;
    endDate?: string;
  };
}

export interface AbsenceCreateData {
  /** The external ID of the absence */
  externalId?: string;
  /** The name of the absence */
  name?: string;
  /** The description of the absence */
  description?: string;
  /** The language of the absence */
  language?: string;
  /** The segment of the absence */
  segment?: string;
  relationships?: {
    id?: string;
    ids?: string[];
    idField?: string;
    overwrite?: boolean;
    ignoreMissing?: boolean;
    relationship?:
      | "businessUnit"
      | "company"
      | "customer"
      | "manager"
      | "parentTeam"
      | "label";
  }[];
}

export interface ActualsSummaryResponse {
  employees: EmployeeWeeklyHours[];
  pagination: PaginationInfo;
  /** List of week start dates for the month */
  weeks: string[];
}

export interface EmployeeWeeklyHours {
  /**
   * Employee ID
   * @format uuid
   */
  id: string;
  /** Employee full name */
  name: string;
  /** Weekly hour summaries for each week in the month */
  weeklyHours: WeeklyHourSummary[];
}

export interface WeeklyHourSummary {
  /**
   * Start date of the week (Monday)
   * @format date
   */
  weekStartDate: string;
  /**
   * Total hours for the week (decimal format)
   * @format float
   */
  hours: number;
  /** Total hours for the week formatted as HH:MM */
  hoursFormatted?: string;
  /** Status code for the week (0=not submitted, 1=submitted, 2=approved) */
  status: number;
}

export interface Address {
  /** @format uuid */
  id?: string;
  streetAddress?: string;
  streetAddress2?: string;
  postalCode?: string;
  city?: string;
  countryId?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  freeformCountry?: string;
}

export interface AddressCreateRequest {
  /** @example "Mannerheimintie 1" */
  streetAddress?: string;
  /** @example "Kamppi" */
  streetAddress2?: string;
  /** @example "00100" */
  postalCode?: string;
  /** @example "Helsinki" */
  city?: string;
  /**
   * Two character representation of the country, e.g., FI for Finland and SE for Sweden.
   * @pattern ^[A-Z]{2}$
   * @example "FI"
   */
  countryId?: string;
  /** @example "Finland" */
  freeformCountry?: string;
}

/** Allocation with financials */
export interface AllocationWithFinancials {
  /** Customer name */
  customerName: string;
  /** Type of project */
  projectType: string;
  /** Project subtype */
  projectSubtype: string;
  /** Commercial model of the project */
  projectCommercialModel: string;
  /** Project name */
  projectName: string;
  /**
   * Project ID
   * @format uuid
   */
  projectId: string;
  /** External project ID */
  projectExternalId: string;
  /** Project task name */
  projectTask: string;
  /** Type of entry */
  entryType: string;
  /** Opening name */
  openingName: string;
  /**
   * Opening ID
   * @format uuid
   */
  openingId: string;
  /**
   * Allocation date
   * @format date
   */
  date: string;
  /** Year number */
  yearNumber: number;
  /** Month number */
  monthNumber: number;
  /** Week number */
  weekNumber: number;
  /** Employee name */
  employeeName: string;
  /** Employee email */
  employeeEmail: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /** External employee ID */
  employeeExternalId: string;
  /** Employee segment */
  employeeSegment: string;
  /** Employee country */
  employeeCountry: string;
  /** Employee primary team */
  employeePrimaryTeam: string;
  /** Employee primary team ID */
  employeePrimaryTeamId: string;
  /** External employee primary team ID */
  employeePrimaryTeamExternalId: string;
  /** Employee business unit */
  employeeBusinessUnit: string;
  /** Employee business unit ID */
  employeeBusinessUnitId: string;
  /** External employee business unit ID */
  employeeBusinessUnitExternalId: string;
  /** Employee company */
  employeeCompany: string;
  /** Employee company ID */
  employeeCompanyId: string;
  /** External employee company ID */
  employeeCompanyExternalId: string;
  /** Project manager name */
  projectManager: string;
  /** Project company */
  projectCompany: string;
  /** Project business unit */
  projectBusinessUnit: string;
  /** Project offering */
  projectOffering: string;
  /** Opening offering */
  openingOffering: string;
  /** Project owner team */
  projectOwnerTeam: string;
  /** Whether the allocation is billable */
  billable: boolean;
  /** Allocated minutes */
  allocatedMinutes: number;
  /** Allocated hours */
  allocatedHours: number;
  /** Allocated days */
  allocatedDays: number;
  /** Actual minutes worked */
  actualMinutes: number;
  /** Actual hours worked */
  actualHours: number;
  /** Actual days worked */
  actualDays: number;
  /** Deviation in minutes */
  deviationMinutes: number;
  /** Deviation in hours */
  deviationHours: number;
  /** Deviation in days */
  deviationDays: number;
  /** Allocation percentage */
  allocation: number;
  /** Allocation note */
  note: string;
  /** Allocation status */
  status: string;
  /** Task ID */
  taskId: string;
  /** External task ID */
  taskExternalId: string;
  /** Customer business ID */
  customerBusinessId: string;
  /** Customer financial ID */
  customerFinancialId: string;
  /**
   * Opening hourly price (from FindApplicablePrice)
   * @format float
   */
  openingHourlyPrice: number | null;
  /**
   * Opening based revenue (openingHourlyPrice * allocatedHours)
   * @format float
   */
  openingBasedRevenue: number | null;
  /** Currency for opening price */
  openingCurrency: string;
  /** Task hourly price (always empty string) */
  taskHourlyPrice: string;
  /** Task based revenue (always empty string) */
  taskBasedRevenue: string;
  /** Currency for task price (always empty string) */
  taskCurrency: string;
  /**
   * Standard cost rate (from FindApplicableCost)
   * @format float
   */
  standardCostRate: number | null;
  /**
   * Standard costs (standardCostRate * allocatedHours)
   * @format float
   */
  standardCosts: number | null;
  /** Currency for standard cost */
  standardCostCurrency: string;
  /**
   * Participant buy rate
   * @format float
   */
  buyRate: number | null;
  /**
   * Participant sell rate
   * @format float
   */
  sellRate: number | null;
}

export interface AllocationResponse {
  /** @format float */
  allocation?: number;
  createdAt?: string;
  id?: string;
  openingId?: string;
  startDate?: string;
  updatedAt?: string;
  opening?: {
    id?: string;
    /**
     * This field is deprecated and will be removed in the next version. Use the subcontractorVisibility field instead.
     * @deprecated
     */
    openToSubcontractors?: boolean;
    /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
    subcontractorVisibility?: SubcontractorVisibility;
    /** @format float */
    probability?: number;
    workType?: string;
    roleId?: string;
    projectlikeId?: string;
    createdAt?: string;
    updatedAt?: string;
    projectlikeName?: string;
    roleName?: string;
  };
}

export interface AllocationCreateRequest {
  allocations?: {
    /** @format float */
    allocation?: number;
    openingId?: string;
    startDate?: string;
  }[];
}

export interface AllocationUpdateRequest {
  allocations?: {
    id?: string;
    /** @format float */
    allocation?: number;
    openingId?: string;
    startDate?: string;
  }[];
}

export interface AllocationRequestV2 {
  /**
   * The ID of the reservation (opening) to allocate. This is the same as the opening ID.
   * The reservation's `allocationMode` determines whether to use `allocationValue` or `hoursValue`.
   * @format uuid
   * @example "eb096ced-d6a3-4332-a22f-3db6a603880a"
   */
  reservationId: string;
  /**
   * Start date of the allocation period (inclusive).
   * Format: YYYY-MM-DD
   * @format date
   * @example "2025-04-09"
   */
  startDate: string;
  /**
   * End date of the allocation period (exclusive - the day after the last allocated day).
   * For a single day allocation on 2025-04-09, set endDate to 2025-04-10.
   * Format: YYYY-MM-DD
   * @format date
   * @example "2025-04-10"
   */
  endDate: string;
  /**
   * Allocation percentage (0-100). Use this when the opening's `allocationMode` is "allocation".
   *
   * - 100 = full-time allocation
   * - 50 = half-time allocation
   * - 37.5 = fractional allocation (e.g. calculated from workdays/hours)
   * - 0 = no allocation (clears the allocation for the period)
   *
   * **Note**: Either `allocationValue` or `hoursValue` must be provided, but not both.
   * @format double
   * @min 0
   * @max 100
   * @example 100
   */
  allocationValue?: number;
  /**
   * Hours to allocate for the period. Use this when the opening's `allocationMode` is "hours".
   *
   * This is the **total hours for the entire period**, not hours per day.
   * For example, to allocate 8 hours for a single day, set `hoursValue: 8.0`.
   * To allocate 8 hours per day for a 5-day period, set `hoursValue: 40.0`.
   *
   * **Note**: Either `allocationValue` or `hoursValue` must be provided, but not both.
   * @format double
   * @min 0
   * @example 8
   */
  hoursValue?: number;
  /**
   * Controls how the new allocation interacts with existing allocations:
   *
   * - **true**: Deletes all existing allocations for this reservation and creates new ones
   *   for the specified period. Use this when setting up initial allocations or when you
   *   want to completely replace the allocation schedule.
   *
   * - **false**: Inserts the new allocation between existing ones, splitting them at the
   *   boundaries. Existing allocations outside the specified period are preserved.
   *   Use this when you want to modify a specific time period without affecting others.
   * @default false
   * @example true
   */
  replaceExisting?: boolean;
  /**
   * The interval type for grouping allocations in the response.
   *
   * - **month**: Allocations are grouped by calendar month
   * - **week**: Allocations are grouped by calendar week
   *
   * This affects how the `allocations` object in the response is structured.
   * @default "month"
   * @example "month"
   */
  intervalType?: "week" | "month";
}

/**
 * Response containing the updated allocation information for the reservation.
 * The `allocations` object contains allocation data grouped by the specified interval type.
 */
export interface AllocationResponseV2 {
  /**
   * The ID of the reservation (opening)
   * @format uuid
   * @example "eb096ced-d6a3-4332-a22f-3db6a603880a"
   */
  id?: string;
  /**
   * The interval type used for grouping allocations
   * @example "month"
   */
  intervalType?: "week" | "month";
  /**
   * The start date of the allocation range
   * @format date
   * @example "2025-04-09"
   */
  startDate?: string;
  /**
   * The end date of the allocation range
   * @format date
   * @example "2025-04-10"
   */
  endDate?: string;
  /**
   * Allocation data grouped by interval (month or week).
   * Keys are interval identifiers (e.g., "2025-04" for month, "2025-W15" for week).
   * @example {"2025-04":{"allocation":100,"hours":168,"probability":100,"weighted":100,"weightedHours":168}}
   */
  allocations?: Record<string, AllocationInterval>;
  /**
   * The ID of the project or projectlike entity this reservation belongs to
   * @format uuid
   * @example "da2a1fa2-e817-4f11-861d-22704c4224be"
   */
  projectlikeId?: string;
  /**
   * The ID of the employee assigned (contracted) to this reservation
   * @format uuid
   * @example "106b074e-1e5f-4c15-bc24-d9c03bd9eb9f"
   */
  contracteeId?: string;
  /**
   * IDs of employees being considered (speculated) for this reservation
   * @example []
   */
  speculateeIds?: string[];
}

/**
 * Allocation data for a specific interval (month or week).
 *
 * **Important**: When `allocationMode` is "hours", the `allocation` field represents
 * a calculated percentage based on working hours in that interval, not the input value.
 */
export interface AllocationInterval {
  /**
   * Allocation percentage for this interval.
   *
   * - When `allocationMode` is "allocation": This is the set percentage (0-100)
   * - When `allocationMode` is "hours": This is a **calculated** percentage based on
   *   (hours / total working hours in interval) * 100
   * @format float
   * @example 100
   */
  allocation?: number;
  /**
   * Total allocated hours for this interval.
   *
   * - When `allocationMode` is "allocation": Calculated as (allocation% / 100) * working hours
   * - When `allocationMode` is "hours": The actual hours allocated
   * @format float
   * @example 168
   */
  hours?: number;
  /**
   * Probability percentage for this allocation (from the opening's probability field).
   * Used for weighted calculations in forecasting.
   * @format float
   * @example 100
   */
  probability?: number;
  /**
   * Weighted allocation percentage: (allocation * probability / 100)
   * @format float
   * @example 100
   */
  weighted?: number;
  /**
   * Weighted hours: (hours * probability / 100)
   * @format float
   * @example 168
   */
  weightedHours?: number;
}

export interface Allocation1 {
  /** Customer name */
  customerName?: string;
  /** Project type */
  projectType?: string;
  /** Project subtype */
  projectSubtype?: string;
  /** Project name */
  projectName?: string;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /** Entry type */
  entryType?: string;
  /** Opening name */
  openingName?: string;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /**
   * Date for the allocation in YYYY-MM-DD format
   * @format date
   */
  date?: string;
  /** Year number */
  yearNumber?: number;
  /** Month number */
  monthNumber?: number;
  /** Week number */
  weekNumber?: number;
  /** Employee name */
  employeeName?: string;
  /** Employee email */
  employeeEmail?: string;
  /** Employee external id */
  employeeExternalId?: string;
  /**
   * Employee id
   * @format uuid
   */
  employeeId?: string;
  /** Billable status */
  billable?: boolean;
  /** Actual minutes */
  actualMinutes?: number;
  /** Actual hours */
  actualHours?: number;
  /** Actual days */
  actualDays?: number;
  /** Allocated minutes */
  allocatedMinutes?: number;
  /** Allocated hours */
  allocatedHours?: number;
  /** Allocated days */
  allocatedDays?: number;
  /** Deviation minutes */
  deviationMinutes?: number;
  /** Deviation hours */
  deviationHours?: number;
  /** Deviation days */
  deviationDays?: number;
  /** Note for the allocation */
  note?: string;
  /** Status of the allocation */
  status?: string;
  /** Employee primary team name */
  employeePrimaryTeam?: string;
  /**
   * Employee primary team id
   * @format uuid
   */
  employeePrimaryTeamId?: string;
  /** Employee primary team external id */
  employeePrimaryTeamExternalId?: string;
  /** Employee business unit name */
  employeeBusinessUnit?: string;
  /**
   * Employee business unit id
   * @format uuid
   */
  employeeBusinessUnitId?: string;
  /** Employee business unit external id */
  employeeBusinessUnitExternalId?: string;
  /** Employee company name */
  employeeCompany?: string;
  /** Employee company external id */
  employeeCompanyExternalId?: string;
  /**
   * Employee company id
   * @format uuid
   */
  employeeCompanyId?: string;
  /** Employee country */
  employeeCountry?: string;
  /** Employee segment */
  employeeSegment?: string;
  /** Allocation percentage */
  allocation?: number;
  /** Customer Business Id */
  customerBusinessId?: string;
  /** Customer Financial Id */
  customerFinancialId?: string;
  /** External product identifier of the task */
  taskProductExternalId?: string | null;
}

export interface AvatarUpdateResponse {
  /** Avatar URL (deprecated, use avatarFileId instead) */
  avatar?: string;
  /**
   * File ID of the uploaded avatar image
   * @format uuid
   */
  avatarFileId?: string;
}

export interface BankDetails {
  /** @format uuid */
  id: string;
  bankName?: string | null;
  bankAccountHolderName?: string | null;
  bankAccountNumber?: string | null;
  iban?: string | null;
  bic?: string | null;
  currency?: string | null;
}

export interface BankDetailsUpdateRequest {
  bankName?: string | null;
  bankAccountHolderName?: string | null;
  bankAccountNumber?: string | null;
  iban?: string | null;
  bic?: string | null;
  currency?: string | null;
}

export interface InvoiceBase {
  /** Invoice external id */
  externalId?: string;
  /**
   * Invoice shipping date
   * @format date
   */
  shippingDate?: string;
  /**
   * Invoice date from which the payment terms are applied in YYYY-MM-DD format
   * @format date
   */
  invoiceDate?: string;
  /** Payment terms in days. Due date will be calculated by invoice date + payment terms */
  paymentTerm?: number;
  /** Subject for the invoice */
  subject?: string;
  /** Reference code for the invoice */
  referenceCode?: string;
  /** Purchase order number */
  purchaseOrderNumber?: string;
  /** How the invoice should be grouped */
  grouping?: "TOTAL" | "TASKS_WITH_HOURS" | "PEOPLE";
  /** Three letter code for the currency, ex EUR, USD */
  currencyCode?: string;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /** Invoice discount */
  discount?: number;
  /** Invoice discount type */
  discountType?: "PERCENTAGE" | "VALUE";
  /**
   * Project customer id
   * @format uuid
   */
  customerId?: string;
  /**
   * Project customer external id
   * @format uuid
   */
  customerExternalId?: string;
  /**
   * Customer address id
   * @format uuid
   */
  customerAddressId?: string;
  /** Contact person name */
  contactPersonName?: string | null;
  /**
   * Delivery start date
   * @format date
   */
  deliveryStartDate?: string;
  /**
   * Delivery end date
   * @format date
   */
  deliveryEndDate?: string;
  /**
   * Uninvoiced up until date
   * @format date
   */
  uninvoicedUntilDate?: string;
  /** Status of the invoice */
  status?: "DRAFT" | "CREATED" | "READY_FOR_EXPORT" | "EXPORTED" | "DELETED";
}

export type InvoicesResponse = InvoiceBase & {
  /**
   * Invoice id
   * @format uuid
   */
  id: string;
  /** Invoice number */
  invoiceNumber: number;
  /** Invoice sum */
  invoiceSum: number;
  /** Invoice hours total amount */
  invoiceHoursSum: number;
  /** Project customer name */
  customerName?: string;
  /** Project customer external id */
  customerExternalId?: string;
  /** Project customer business id */
  customerBusinessId?: string;
  /** Project customer financial id */
  customerFinancialId?: string;
  /**
   * Billing customer id
   * @format uuid
   */
  billingCustomerId?: string;
  /** Billing customer external id */
  billingCustomerExternalId?: string;
  /** Billing customer name */
  billingCustomerName?: string;
  /** Billing customer business id */
  billingCustomerBusinessId?: string;
  /** Billing customer financial id */
  billingCustomerFinancialId?: string;
  /** Project name */
  projectName?: string;
  /** Customer address */
  customerAddress?: string | null;
  /**
   * Automatically calculated based on invoiceDate + paymentTerm. Null when invoiceDate or paymentTerm is not set.
   * @format date
   */
  dueDate?: string | null;
  /**
   * Timestamp of creation
   * @format date-time
   */
  createdAt?: string;
  /**
   * Timestamp of last update
   * @format date-time
   */
  updatedAt?: string;
  /**
   * Invoice hour groups if invoice rows included
   * @minItems 0
   */
  invoiceHourGroups?: InvoiceHourGroup[];
  /**
   * Invoice other rows if invoice rows included
   * @minItems 0
   */
  invoiceOtherRows?: InvoiceOtherRow[];
};

export interface InvoiceHourRowBase {
  /** Comment for the invoice hour row */
  comment?: string;
  /** How many minutes will be billed */
  minutes?: number;
  /** Unit price of the row */
  unitPrice?: number;
  /** How much discount should be applied on the invoice */
  discount?: number;
  /** What type of discount */
  discountType?: "PERCENTAGE" | "VALUE";
  /** Deviation reason for the invoice hour row */
  deviation?: string;
}

export type InvoiceHourRow = InvoiceHourRowBase & {
  /**
   * The id of the invoice hour row
   * @format uuid
   */
  id?: string;
  /**
   * The id of the hour the invoice hour row will be based on
   * @format uuid
   */
  hourId?: string;
  /** The amount billed, price * minutes / 60 */
  amount?: number;
  /** Name of the employee */
  employeeName?: string;
  /** Name of the task */
  taskName?: string;
  /**
   * Id of the employee
   * @format uuid
   */
  employeeId?: string;
  /**
   * Id of the task
   * @format uuid
   */
  taskId?: string;
};

export type InvoiceHourGroup = {
  /**
   * Id of the group
   * @format uuid
   */
  groupId?: string;
  /** Optional comment for the group */
  comment?: string;
  /** Name of the group */
  groupName?: string;
  /** Sum of invoiced monetary value for the group */
  amountNet?: number;
  /** Sum of invoiced hours for the group */
  quantity?: number;
  /** Average price per hour for the group */
  unitPrice?: number | null;
  /**
   * Unit id of the group
   * @format uuid
   */
  unitId?: string;
  /** Unit external id of the group */
  unitExternalId?: string;
  /** Unit of the group */
  unit?: string;
  /** Unit code of the group */
  unitCode?: string;
  /** VAT percentage */
  vatPercentage?: number | null;
  /** Code for the product */
  productCode?: string | null;
  /** VAT code */
  vatCode?: string | null;
  /**
   * Employee ID, if grouping is PEOPLE
   * @format uuid
   */
  employeeId?: string | null;
  /**
   * Product ID
   * @format uuid
   */
  productId?: string | null;
  /** Name of the product */
  productName?: string | null;
  /**
   * Task ID, if grouping is TASKS or TASKS_WITH_HOURS
   * @format uuid
   */
  taskId?: string | null;
  /**
   * VAT rate ID
   * @format uuid
   */
  vatRateId?: string | null;
  /** Order of the group */
  order?: number;
  /** Invoice hour rows for the group */
  rows?: InvoiceHourRow[];
};

export interface InvoiceOtherRowBase {
  /** Name of the invoice other row */
  name?: string;
  /** Comment for the invoice other row */
  comment?: string;
  /**
   * Unit id of the row
   * @format uuid
   */
  unitId?: string;
  /** The quantity of the row */
  quantity?: number;
  /** The unit price of the row */
  unitPrice?: number;
  /** The net amount of the row */
  amountNet?: number;
  /**
   * Timestamp of when the row was checked
   * @format timestamp
   */
  checkedAt?: string;
  /**
   * Id of the person who checked the row
   * @format uuid
   */
  checkedById?: string;
  /**
   * Vat rate id
   * @format uuid
   */
  vatRateId?: string;
  /**
   * Vat external id
   * @format uuid
   */
  vatExternalId?: string;
  /**
   * Id for the product
   * @format uuid
   */
  productId?: string;
}

export type InvoiceOtherRow = InvoiceOtherRowBase & {
  /**
   * The id of the invoice other row
   * @format uuid
   */
  id?: string;
  /** Vat percentage */
  vatPercentage?: number;
  /** Vat code of the row */
  vatCode?: string;
  /** Name of the product */
  productName?: string;
  /** Code for the product */
  productCode?: string;
  /** Unit price of the other row item */
  unitPrice?: number;
  /** Unit of the row */
  unit?: string;
  /** Unit code of the row */
  unitCode?: string;
  /** Unit external id of the row */
  unitExternalId?: string;
  /**
   * Unit id of the row
   * @format uuid
   */
  unitId?: string;
};

export interface BusinessUnit {
  /** BusinessUnit ID */
  id?: string;
  /** BusinessUnit external ID */
  externalId?: string;
  /** BusinessUnit description */
  description?: string;
  /** BusinessUnit type */
  type?: "BUSINESS_UNIT" | "TEAM" | "COMPANY";
  /** BusinessUnit name */
  name?: string;
  /** The date from which this business unit became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this business unit was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the business unit is currently active. */
  endDate?: string;
  /** BusinessUnit created at timestamp */
  createdAt?: string;
  /** BusinessUnit updated at timestamp */
  updatedAt?: string;
  /** BusinessUnit address ID */
  addressId?: string;
  /** BusinessUnit lead ID */
  leadId?: string;
  primaryTeamMembers?: {
    /** Employee ID */
    id?: string;
  }[];
  teamMembersConnection?: {
    /** Employee ID */
    id?: string;
  }[];
  teamOfferingsConnection?: {
    /** Employee ID */
    id?: string;
  }[];
}

export interface BusinessUnitCreate {
  /** BusinessUnit external ID */
  externalId?: string;
  /** BusinessUnit name */
  name?: string;
  /** BusinessUnit description */
  description?: string;
  /** The date from which this business unit became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this business unit was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the business unit is currently active. */
  endDate?: string;
  /** @example [{"relationship":"address","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"teamMember","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: (RelationshipCreateData & {
    /** The type of relationship to create */
    relationship?: "address" | "lead" | "teamMember" | "teamOffering";
  })[];
}

export interface RelationshipCreateData {
  /** The ID of the related node */
  id?: string;
  /** The IDs of the related nodes */
  ids?: string[];
  /** The field in the related node to use as the ID */
  idField?: string;
  /** Whether to overwrite existing relationships */
  overwrite?: boolean;
  /** Whether to ignore missing relationships */
  ignoreMissing?: boolean;
  /** The type of relationship to create */
  relationship?: string;
  /** Additional properties for the relationship */
  additionalProperties?: {
    /**
     * Skill proficiency level (for skill relationships)
     * @format float
     */
    proficiency?: number;
    /**
     * Motivation level (for skill relationships)
     * @format float
     */
    motivation?: number;
    /** Whether this is a core skill (for skill relationships) */
    isCoreSkill?: boolean;
    /** Whether skill is visible in CV (for skill relationships) */
    visibleInCv?: boolean;
    /**
     * Past experience as ISO 8601 duration (for skill relationships)
     * @format duration
     */
    pastExperience?: string;
    /** Certificate issuer (for certificate relationships) */
    issuer?: string;
    /** Certificate issue date (for certificate relationships) */
    issued?: string;
    /** Certificate expiry date (for certificate relationships) */
    expires?: string;
    /** Certificate description (for certificate relationships) */
    description?: string;
  };
}

export interface BusinessUnitResponse {
  /** @format uuid */
  id: string;
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  description?: string;
  /**
   * The date from which this business unit became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this business unit was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the business unit is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this business unit
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** Managers assigned to this business unit */
  managers?: EmbeddedManagerResponse[];
}

export interface BusinessUnitCreateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  description?: string;
  /**
   * The date from which this business unit became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this business unit was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the business unit is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this business unit
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
}

export interface BusinessUnitUpdateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name?: string;
  description?: string;
  /**
   * The date from which this business unit became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this business unit was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the business unit is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this business unit
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
}

export interface EmbeddedManagerResponse {
  /**
   * Manager record ID
   * @format uuid
   */
  id: string;
  /**
   * ID of the employee who is a manager
   * @format uuid
   */
  employeeId: string;
  /**
   * ID of the position held by this manager
   * @format uuid
   */
  positionId: string;
  /** Name of the manager employee */
  employeeName?: string;
  /**
   * Avatar file ID of the manager employee
   * @format uuid
   */
  employeeAvatarFileId?: string;
}

export interface ManagerResponse {
  /**
   * Manager record ID
   * @format uuid
   */
  id: string;
  /**
   * ID of the employee who is a manager
   * @format uuid
   */
  employeeId: string;
  /**
   * ID of the organization unit
   * @format uuid
   */
  organizationUnitId: string;
  /**
   * ID of the position held by this manager
   * @format uuid
   */
  positionId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface ManagerCreateRequest {
  /**
   * ID of the employee to add as manager
   * @format uuid
   */
  employeeId: string;
  /**
   * ID of the position for this manager. Defaults to "Manager" position if not provided.
   * @format uuid
   */
  positionId?: string;
}

export interface ManagerUpdateRequest {
  /**
   * ID of the position for this manager
   * @format uuid
   */
  positionId: string;
}

export interface ManagerListResponse {
  data: ManagerResponse[];
}

export interface MembersCreateRequest {
  /** IDs of employees to add as members */
  employeeIds: string[];
}

export interface MemberListResponse {
  data: MemberResponse[];
}

export interface OfferingResponse {
  /**
   * ID of the offering
   * @format uuid
   */
  offeringId: string;
  /**
   * ID of the organization unit
   * @format uuid
   */
  organizationUnitId: string;
  /** @format date-time */
  createdAt: string;
}

export interface OfferingsCreateRequest {
  /** IDs of offerings to add */
  offeringIds: string[];
}

export interface OfferingListResponse {
  data: OfferingResponse[];
}

export interface MemberResponse {
  /**
   * ID of the employee who is a member
   * @format uuid
   */
  employeeId: string;
  /**
   * ID of the organization unit (team, business unit, or company)
   * @format uuid
   */
  organizationUnitId: string;
  /** @format date-time */
  createdAt: string;
  /** Whether this is the employee's primary organization unit or a secondary membership */
  primary: boolean;
}

export interface CertificateResponse {
  /** @format uuid */
  id?: string;
  externalId?: string;
  name?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface CertificateRequest {
  externalId?: string;
  name?: string;
  description?: string;
}

export interface CertificateUpdateRequest {
  name?: string;
  description?: string;
}

export interface ErrorResponse {
  /** Error message */
  message?: string;
}

/** Represents a commercial role in the system */
export interface CommercialRole {
  /**
   * Unique identifier for the commercial role
   * @format uuid
   */
  id: string;
  /**
   * Name of the commercial role
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  /**
   * Detailed description of the role and its responsibilities
   * @maxLength 1000
   */
  description?: string | null;
  /**
   * Indicates whether employees with this role can self-allocate to projects.
   * When true, employees can assign themselves to opportunities/projects
   * without manager approval.
   */
  selfAllocation: boolean;
  /**
   * Timestamp when the role was created (ISO 8601 format in UTC)
   * @format date-time
   */
  createdAt: string;
  /**
   * Timestamp when the role was last updated (ISO 8601 format in UTC)
   * @format date-time
   */
  updatedAt: string;
}

/** Request body for creating a new commercial role */
export interface CommercialRoleCreateRequest {
  /**
   * Name of the commercial role (required, must not be empty)
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  /**
   * Detailed description of the role (optional)
   * @maxLength 1000
   */
  description?: string | null;
  /**
   * Whether employees with this role can self-allocate to projects.
   * Defaults to false if not provided.
   * @default false
   */
  selfAllocation?: boolean;
}

/** Request body for updating an existing commercial role */
export interface CommercialRoleUpdateRequest {
  /**
   * Updated name of the commercial role (required, must not be empty)
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  /**
   * Updated description of the role (optional, can be set to null to clear)
   * @maxLength 1000
   */
  description?: string | null;
  /** Updated self-allocation setting */
  selfAllocation?: boolean;
}

/**
 * Request body for partially updating an existing commercial role. Any
 * property omitted from the body is left unchanged on the stored role.
 */
export interface CommercialRolePatchRequest {
  /**
   * New name of the commercial role. If provided, must be non-empty. Omit to keep the current value.
   * @minLength 1
   * @maxLength 255
   */
  name?: string;
  /**
   * New description of the role. Omit to keep the current value, send a
   * string to update, or send `null` to clear.
   * @maxLength 1000
   */
  description?: string | null;
  /** New self-allocation setting. Omit to keep the current value. */
  selfAllocation?: boolean;
}

/**
 * An allocation record defining the allocation value starting from a specific date.
 * The allocation value applies from `startDate` until the next allocation's `startDate`.
 *
 * **Important**: Either `allocation` OR `hours` will be set, never both.
 * Which field is used depends on the opening's `allocationMode`:
 * - When `allocationMode` is "allocation": `allocation` field contains percentage (0-100)
 * - When `allocationMode` is "hours": `hours` field contains the hours value
 */
export interface Allocation {
  /**
   * Unique identifier for this allocation record
   * @format uuid
   * @example "88d4e9f4-0964-44cd-a7f9-b7611d4727e0"
   */
  id?: string;
  /**
   * Allocation as a percentage (0-100). Only set when the opening's `allocationMode` is "allocation".
   *
   * - 100 = full-time allocation (100% of working hours)
   * - 50 = half-time allocation
   * - 0 = no allocation (marks the end of an allocation period)
   *
   * **Note**: When `allocationMode` is "hours", this field will be null and `hours` will be set instead.
   * @format float
   * @example 100
   */
  allocation?: number;
  /**
   * The date from which this allocation value applies (inclusive).
   * The allocation continues until the next allocation record's `startDate`.
   * Format: YYYY-MM-DD
   * @format date
   * @example "2025-04-09"
   */
  startDate?: string;
  /**
   * Allocation as total hours for the period. Only set when the opening's `allocationMode` is "hours".
   *
   * This represents the total hours from this allocation's `startDate` until the next allocation's `startDate`.
   * For example, if `hours` is 8 and the period is one working day, it means 8 hours for that day.
   *
   * **Note**: When `allocationMode` is "allocation", this field will be null and `allocation` will be set instead.
   * @format float
   * @example 8
   */
  hours?: number;
}

export interface EmployeeConnection {
  /** @format uuid */
  id?: string;
  email?: string;
  name?: string;
  /**
   * File ID for the employee's avatar image
   * @format uuid
   */
  avatarFileId?: string;
}

export interface EmployeeWithRatesConnection {
  /** @format uuid */
  id?: string;
  email?: string;
  name?: string;
  /**
   * File ID for the employee's avatar image
   * @format uuid
   */
  avatarFileId?: string;
  stage?: string;
  /** The human-readable description of the employee's stage */
  stageDescription?: string;
  /** @format float */
  buyRate?: number;
  /** @format float */
  sellRate?: number;
  /** Internal staffing note about this candidate. Only returned when the requesting user has the `opening:full_read` scope on the opening, or when the candidate is reading their own row (`employeeId == userId`); otherwise omitted. */
  note?: string;
}

export interface ProjectlikeOffering {
  /** @format uuid */
  id?: string;
  name?: string;
}

export interface LabeledAsConnection {
  /** @format uuid */
  id?: string;
  name?: string;
  description?: string;
  category?: string;
  /** Color of the label for UI display */
  color?: "BLUE" | "GREEN" | "GREY" | "ORANGE" | "PINK" | "PURPLE" | "RED";
  /** Type of label - global labels are visible to all users, staffing labels are visible only to admin-level roles */
  labelType?: "global" | "staffing";
}

export interface CompanyCommon {
  /** @format uuid */
  id: string;
  name: string;
}

export interface RequirementSkillConnection {
  /** @format uuid */
  id?: string;
  /** @format float */
  proficiency?: number;
  name?: string;
}

export interface HrCustomField {
  name: string;
  description?: string | null;
  fieldType:
    | "short-text"
    | "long-text"
    | "number"
    | "date"
    | "boolean"
    | "single-select"
    | "multi-select";
  options?: string[];
  value?: string | number | boolean | string[] | null;
}

export interface FlexSummary {
  /**
   * Employee id
   * @format uuid
   */
  employeeId: string;
  /**
   * First working day in YYYY-MM-DD format
   * @format date
   */
  firstWorkingDay: string;
  /**
   * Month date in YYYY-MM-DD format
   * @format date
   */
  month: string;
  /**
   * Week date in YYYY-MM-DD format
   * @format date
   */
  week: string;
  /** Flex until today */
  flexUntilToday: number;
  /** Flex until start of week */
  flexUntilStartOfWeek: number;
  /**
   * Expected working hours for the month
   * @format float
   */
  expectedWorkingHoursInMonth: number;
  /**
   * Expected working hours for the week
   * @format float
   */
  expectedWorkingHoursInWeek: number;
  /** Unsubmitted minutes in total */
  unsubmittedMinutes: number;
  /** Unsubmitted minutes in this month */
  unsubmittedMinutesThisMonth: number;
  /** Minutes in working day */
  minutesInWorkingDay: number;
  /** Flex adjustments that fall within the current week */
  flexAdjustmentsInWeek?: {
    /**
     * Date of the flex adjustment
     * @format date
     */
    date: string;
    /** Flex adjustment in minutes (positive or negative) */
    minutes: number;
  }[];
}

export interface FullTimecardsResponse {
  /**
   * Timecard ID
   * @format uuid
   */
  id: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /**
   * Week date in YYYY-MM-DD format (can be any day of the week; it will be truncated to the start of the week)
   * @format date
   */
  week: string;
  /**
   * Month date in YYYY-MM-DD format (can be any day of the month; it will be truncated to the start of the month)
   * @format date
   */
  month: string;
  /** Minutes worked */
  minutes: number;
  /** Timecard status */
  status: "SUBMITTED" | "SAVED" | "NEW";
  /**
   * Frozen at date in YYYY-MM-DD format
   * @format datetime
   */
  frozenAt?: string;
  /**
   * Unfrozen until date in YYYY-MM-DD format
   * @format datetime
   */
  unfrozenUntil?: string;
  /**
   * Updated at date in YYYY-MM-DD format
   * @format datetime
   */
  updatedAt: string;
  /**
   * Created at date in YYYY-MM-DD format
   * @format datetime
   */
  createdAt: string;
}

/** A comparison expression using a filter operator */
export type BackendComparisonExp = Record<
  string,
  string | number | boolean | (string | number)[]
>;

/**
 * A boolean expression for filtering
 * @example {"name":{"contains":"John"},"age":{"greater_than":25},"_and":[{"department":{"equals":"Engineering"}},{"skills":{"contains":"Go"}}],"_or":[{"title":{"equals":"Senior Developer"}},{"level":{"greater_than_equal":5}}]}
 */
// Generated by patch-generated-api.js
export interface BackendBoolExp {
  [key: string]:
    | BackendComparisonExp
    | BackendBoolExp
    | BackendBoolExp[];
}
// End of patch-generated-api.js

export interface TimeEntryResponse {
  /**
   * Time entry id
   * @format uuid
   */
  id?: string;
  /** Time entry external id */
  externalId?: string;
  /**
   * Date for the time entry in YYYY-MM-DD format
   * @format date
   */
  date?: string;
  /** Employee name */
  employeeName?: string;
  /** Employee external id */
  employeeExternalId?: string;
  /**
   * Employee id
   * @format uuid
   */
  employeeId?: string;
  /** Inserted minutes */
  minutes?: number;
  /** Description for the time entry */
  description?: string;
  /** Status of the time entry */
  status?:
    | "NEW"
    | "SAVED"
    | "CHANGE_REQUESTED"
    | "SUBMITTED"
    | "APPROVED"
    | "DELETED";
  /** Customer name */
  customerName?: string;
  /** Customer external id */
  customerExternalId?: string;
  /**
   * Customer id
   * @format uuid
   */
  customerId?: string;
  /** Project name */
  projectName?: string;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /** Project task id */
  taskId?: string;
  /** Project task external id */
  taskExternalId?: string;
  /** Task row number to identify the task if there are multiple entries for same task in the same day (used for sorting) */
  taskRowNumber?: number;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /**
   * Reference to the timecard this entry belongs to
   * @format uuid
   */
  timeCardId?: string;
  /**
   * Time card row id
   * @format uuid
   */
  timeCardRowId?: string;
}

export interface TimeEntryPatchResponse {
  /**
   * Time entry id
   * @format uuid
   */
  id?: string;
  /** Time entry external id */
  externalId?: string;
  /**
   * Date for the time entry in YYYY-MM-DD format
   * @format date
   */
  date?: string;
  /** Note for the time entry */
  description?: string;
  /**
   * Employee id
   * @format uuid
   */
  employeeId?: string;
  /** Inserted minutes */
  minutes?: number;
  /** Status of the time entry */
  status?:
    | "NEW"
    | "SUBMITTED"
    | "SAVED"
    | "CHANGE_REQUESTED"
    | "APPROVED"
    | "DELETED";
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project task */
  taskId?: string;
  /** Task row number to identify the task if there are multiple entries for same task in the same day (used for sorting) */
  taskRowNumber?: number;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /**
   * Reference to the timecard this entry belongs to
   * @format uuid
   */
  timeCardId?: string;
  /**
   * Reference to the timecard row this entry belongs to
   * @format uuid
   */
  timeCardRowId?: string;
}

export interface TimeEntryDeleteResponse {
  /** Time entry id */
  id?: string;
}

export interface OrganizationUnitRef {
  /** @format uuid */
  id?: string;
  name?: string;
  externalId?: string;
}

export interface CustomerRef {
  /** @format uuid */
  id?: string;
  name?: string;
  logo?: string;
  externalId?: string;
  businessId?: string;
  financialId?: string;
}

export interface SubcategoryRef {
  /** @format uuid */
  id?: string;
  name?: string;
  confidential?: boolean;
  description?: string;
}

export interface FinancialDataV2 {
  projectCurrency?: string;
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
}

export interface Company {
  /**
   * Company ID
   * @format uuid
   */
  id?: string;
  /** Company external ID */
  externalId?: string;
  /** Company description */
  description?: string;
  /** Company type */
  type?: "BUSINESS_UNIT" | "TEAM" | "COMPANY";
  /** Company name */
  name?: string;
  /** The date from which this company became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this company was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active. */
  endDate?: string;
  /** Company created at timestamp */
  createdAt?: string;
  /** Company updated at timestamp */
  updatedAt?: string;
  /**
   * Company address ID
   * @format uuid
   */
  addressId?: string;
  /**
   * Company lead ID. Deprecated, use managers instead.
   * @deprecated
   * @format uuid
   */
  leadId?: string;
  primaryTeamMembers?: {
    /**
     * Employee ID
     * @format uuid
     */
    id?: string;
  }[];
  teamMembersConnection?: {
    /**
     * Employee ID
     * @format uuid
     */
    id?: string;
  }[];
  teamOfferingsConnection?: {
    /**
     * Employee ID
     * @format uuid
     */
    id?: string;
  }[];
  managers?: {
    /**
     * Employee ID
     * @format uuid
     */
    id?: string;
  }[];
}

export interface CompanyCreate {
  /** Company external ID */
  externalId?: string;
  /** Company name */
  name?: string;
  /** Company description */
  description?: string;
  /** The date from which this company became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this company was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active. */
  endDate?: string;
  /** @example [{"relationship":"lead","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"teamMember","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: (RelationshipCreateData & {
    /** The type of relationship to create */
    relationship?: "address" | "teamMember" | "lead" | "teamOffering";
  })[];
}

export interface CompanyV2 {
  /**
   * Company ID
   * @format uuid
   */
  id: string;
  /** Company external ID */
  externalId: string | null;
  /** Company description */
  description: string | null;
  /** Company name */
  name: string;
  /** The date from which this company became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate: string | null;
  /** The date on which this company was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active. */
  endDate: string | null;
  /** Company created at timestamp */
  createdAt: string;
  /** Company updated at timestamp */
  updatedAt: string;
  /**
   * Company address ID
   * @format uuid
   */
  addressId: string | null;
  /** Company type */
  companyType: CompanyType;
  managerIds: string[];
  companyEmployeesIds: string[];
  /** Managers assigned to this company */
  managers?: EmbeddedManagerResponse[];
  /** Parent company details */
  parent?: {
    /**
     * Parent company ID
     * @format uuid
     */
    id?: string;
    /** Parent company external ID */
    externalId?: string | null;
    /** Parent company name */
    name?: string;
  } | null;
}

export interface CompanyCreateRequestV2 {
  /** Company external ID */
  externalId?: string | null;
  /** Company name */
  name: string;
  /** Company description */
  description?: string | null;
  /** The date from which this company became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string | null;
  /** The date on which this company was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active. */
  endDate?: string | null;
  /** Company type */
  companyType: CompanyType;
  /**
   * Address ID
   * @format uuid
   */
  addressId?: string | null;
  manager?: {
    ids?: string[];
  } | null;
  companyEmployee?: {
    ids?: string[];
  } | null;
  /** Parent company reference (provide either id or externalId, not both) */
  parentCompany?:
    | {
        /**
         * Parent company ID
         * @format uuid
         */
        id: string;
      }
    | {
        /** Parent company external ID */
        externalId: string;
      }
    | null;
}

export interface CompanyUpdateRequestV2 {
  /** Company external ID */
  externalId?: string | null;
  /** Company name */
  name?: string | null;
  /** Company description */
  description?: string | null;
  /** The date from which this company became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string | null;
  /** The date on which this company was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active. */
  endDate?: string | null;
  /** Company type */
  companyType?: CompanyType | null;
  /**
   * Address ID
   * @format uuid
   */
  addressId?: string | null;
  manager?: {
    ids?: string[];
    /**
     * Overwrite existing managers
     * @default true
     */
    overwrite?: boolean;
  } | null;
  companyEmployee?: {
    ids?: string[];
  } | null;
  /** Parent company reference (provide either id or externalId, not both) */
  parentCompany?:
    | {
        /**
         * Parent company ID
         * @format uuid
         */
        id: string;
      }
    | {
        /** Parent company external ID */
        externalId: string;
      }
    | null;
}

/** Lean reference to the parent company. Present whenever parentId is set; absent when the company has no parent. */
export interface CompanyParentReference {
  /** @format uuid */
  id: string;
  name: string;
}

/** Manager summary inlined on CompanyResponse. The authoritative manager record (with positionId, createdAt, etc.) is available via /v3/companies/{id}/managers. */
export interface EmbeddedManager {
  /**
   * Manager record ID
   * @format uuid
   */
  id: string;
  /**
   * ID of the employee who is a manager
   * @format uuid
   */
  employeeId: string;
  /** Display name of the manager employee */
  employeeName: string;
  /**
   * Avatar file ID of the manager employee, if set
   * @format uuid
   */
  employeeAvatarFileId?: string;
}

export interface CompanyResponse {
  /** @format uuid */
  id: string;
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  /** Company type */
  companyType?: CompanyType;
  description?: string;
  /**
   * The date from which this company became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this company was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the parent organization unit (for subsidiaries)
   * @format uuid
   */
  parentId?: string;
  /** Lean reference to the parent company. Present whenever parentId is set; absent when the company has no parent. */
  parent?: CompanyParentReference;
  /** Managers assigned to this company. Visible to anyone who can view the company; ordered by createdAt ascending. */
  managers?: EmbeddedManager[];
  /** Whether a company is currently usable. Defaults to ACTIVE on create. Only present for callers with write access. */
  status?: CompanyStatus;
  /** Company size category. Only present for callers with write access. */
  size?: CompanySize;
  /** Country code (ISO 3166-1 alpha-2). Only present for callers with write access. */
  countryId?: string;
  /**
   * Free-form location label, e.g. an HQ city. Only present for callers with write access.
   * @maxLength 200
   */
  location?: string;
  /**
   * Business identifier (e.g. Finnish y-tunnus). Not validated. Only present for callers with write access.
   * @maxLength 64
   */
  businessId?: string;
  /**
   * Tax code. Not validated. Only present for callers with write access.
   * @maxLength 64
   */
  taxCode?: string;
  /**
   * Internal notes about the company. Only present for callers with write access.
   * @maxLength 4000
   */
  internalNotes?: string;
  /** Skills attached to the company. Only present for callers with write access. */
  skills?: CompanySkillReference[];
  /** External links attached to the company. Only present for callers with write access. */
  externalLinks?: ExternalLinkResponse[];
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CompanyCreateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  /** Company type */
  companyType: CompanyType;
  description?: string;
  /**
   * The date from which this company became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this company was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the parent company. Must reference a company organization unit, not a team or business unit.
   * @format uuid
   */
  parentId?: string;
  /** Whether a company is currently usable. Defaults to ACTIVE on create. Only present for callers with write access. */
  status?: CompanyStatus;
  /** Company size category. Only present for callers with write access. */
  size?: CompanySize;
  /** Country code (ISO 3166-1 alpha-2). */
  countryId?: string;
  /** @maxLength 200 */
  location?: string;
  /** @maxLength 64 */
  businessId?: string;
  /** @maxLength 64 */
  taxCode?: string;
  /** @maxLength 4000 */
  internalNotes?: string;
}

/**
 * PATCH semantics: omit a property to leave it unchanged. For nullable
 * properties (description, parentId, size, countryId, location,
 * businessId, taxCode, internalNotes), pass `null` to clear the stored
 * value.
 */
export interface CompanyUpdateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name?: string;
  /** Company type */
  companyType?: CompanyType;
  /** Free-form description. Pass `null` to clear. */
  description?: string | null;
  /**
   * The date from which this company became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this company was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the company is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the parent company. Must reference a company organization unit, not a team or business unit, and cannot reference the company being updated. Pass `null` to clear (e.g. when promoting a subsidiary to a top-level company).
   * @format uuid
   */
  parentId?: string | null;
  /** Whether a company is currently usable. Defaults to ACTIVE on create. Only present for callers with write access. */
  status?: CompanyStatus;
  /** Company size category. Pass `null` to clear. */
  size?: CompanySize | null;
  /** Country code (ISO 3166-1 alpha-2). Pass `null` to clear. */
  countryId?: string | null;
  /**
   * Free-form location label, e.g. an HQ city. Pass `null` to clear.
   * @maxLength 200
   */
  location?: string | null;
  /**
   * Business identifier (e.g. Finnish y-tunnus). Pass `null` to clear.
   * @maxLength 64
   */
  businessId?: string | null;
  /**
   * Tax code. Pass `null` to clear.
   * @maxLength 64
   */
  taxCode?: string | null;
  /**
   * Internal notes about the company. Pass `null` to clear.
   * @maxLength 4000
   */
  internalNotes?: string | null;
}

export interface CompanySkillReference {
  /**
   * Skill ID
   * @format uuid
   */
  id: string;
  /** Skill name */
  name: string;
}

export interface CompanySkillsListResponse {
  data: CompanySkillReference[];
  pagination: PaginationInfo;
}

export interface CompanySkillCreateRequest {
  /**
   * ID of the skill to attach
   * @format uuid
   */
  skillId: string;
}

export interface CompanySkillsReplaceRequest {
  /** Full set of skill IDs that should be attached to the company. The existing list is replaced. */
  skillIds: string[];
}

export interface ExternalLinkResponse {
  /** @format uuid */
  id: string;
  /** @format uuid */
  organizationUnitId: string;
  /** Link URL. Always uses the http or https scheme. */
  url: string;
  name: string;
  description?: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface ExternalLinkListResponse {
  data: ExternalLinkResponse[];
  pagination: PaginationInfo;
}

export interface ExternalLinkCreateRequest {
  /**
   * Link URL. Must use the http or https scheme; other schemes (javascript, data, mailto, file, ...) are rejected.
   * @maxLength 2048
   */
  url: string;
  /** @maxLength 200 */
  name: string;
  /** @maxLength 1000 */
  description?: string;
}

/**
 * PATCH semantics: omit a property to leave it unchanged. For description,
 * pass `null` to clear the stored value. url and name are required non-empty
 * strings — empty values are rejected.
 */
export interface ExternalLinkUpdateRequest {
  /**
   * Link URL. Must use the http or https scheme; other schemes (javascript, data, mailto, file, ...) are rejected.
   * @maxLength 2048
   */
  url?: string;
  /** @maxLength 200 */
  name?: string;
  /**
   * Free-form description. Pass `null` to clear.
   * @maxLength 1000
   */
  description?: string | null;
}

export interface ExternalLinkReplaceItem {
  /**
   * Set to the ID of an existing link to keep that row (preserving its `id`
   * and `createdAt`) and apply any updated `url`, `name`, or `description`.
   * Omit for new links — a fresh row will be inserted. Any existing link
   * whose ID is not present in the payload is deleted. An ID that does not
   * match an existing link on this organization unit returns 404.
   * @format uuid
   */
  id?: string;
  /**
   * Link URL. Must use the http or https scheme; other schemes (javascript, data, mailto, file, ...) are rejected.
   * @maxLength 2048
   */
  url: string;
  /** @maxLength 200 */
  name: string;
  /** @maxLength 1000 */
  description?: string;
}

export interface ExternalLinksReplaceRequest {
  /**
   * Full set of external links that should be attached to the company.
   * Items with an `id` matching an existing link are kept (and updated in
   * place); items without an `id` are inserted; existing links whose ID
   * is not present in the payload are deleted.
   */
  links: ExternalLinkReplaceItem[];
}

export interface CompanyManagerResponse {
  /**
   * Manager record ID
   * @format uuid
   */
  id: string;
  /**
   * ID of the employee who is a manager
   * @format uuid
   */
  employeeId: string;
  /** Display name of the manager employee. Visible to anyone who can view the company. */
  employeeName: string;
  /**
   * Avatar file ID of the manager employee, if set. Visible to anyone who can view the company.
   * @format uuid
   */
  employeeAvatarFileId?: string;
  /**
   * ID of the organization unit
   * @format uuid
   */
  organizationUnitId: string;
  /**
   * ID of the position held by this manager
   * @format uuid
   */
  positionId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CompanyManagerListResponse {
  data: CompanyManagerResponse[];
  pagination: PaginationInfo;
}

export interface CompanyMemberListResponse {
  data: MemberResponse[];
  pagination: PaginationInfo;
}

export interface AddedMembersResponse {
  /** Members created by this request. Existing members are not included. */
  data: MemberResponse[];
}

export interface CompanyOfferingResponse {
  /**
   * ID of the offering
   * @format uuid
   */
  id: string;
  /**
   * ID of the organization unit
   * @format uuid
   */
  organizationUnitId: string;
  /** @format date-time */
  createdAt: string;
}

export interface CompanyOfferingListResponse {
  data: CompanyOfferingResponse[];
  pagination: PaginationInfo;
}

export interface AddedOfferingsResponse {
  /** Offerings created by this request. Existing offerings are not included. */
  data: CompanyOfferingResponse[];
}

export interface CompanyEmployeeListResponse {
  data: CompanyEmployee[];
  pagination: CompanyEmployeePagination;
}

export interface CompanyEmployeePagination {
  limit: number;
  offset: number;
  total: number;
  sortBy:
    | "name"
    | "title"
    | "seniority"
    | "team"
    | "office"
    | "businessCountry";
  orderBy: "asc" | "desc";
}

export interface CompanyEmployee {
  /** @format uuid */
  id: string;
  name: string;
  title?: string | null;
  seniority?: CompanyEmployeeSeniority | null;
  team?: CompanyEmployeeTeam | null;
  office?: string | null;
  businessCountry?: CompanyEmployeeBusinessCountry | null;
}

export interface CompanyEmployeeSeniority {
  /** @format uuid */
  id: string;
  name: string;
  level: number;
}

export interface CompanyEmployeeTeam {
  /** @format uuid */
  id: string;
  name: string;
}

export interface CompanyEmployeeBusinessCountry {
  /** Country ID (ISO 3166-1 alpha-2) */
  id: string;
  /** Country name */
  name: string;
}

/** @example {"currency":"USD","baseCurrency":"EUR","date":"2024-06-01","rate":1.18,"source":"API"} */
export interface CurrencyRate {
  /** ISO 4217 currency code */
  currency: string;
  /** ISO 4217 base currency code */
  baseCurrency: string;
  /**
   * Date for the rate (must be 1st of month or 1900-01-01 for default)
   * @format date
   */
  date: string;
  /** Exchange rate */
  rate: number;
  /** Source of the rate (ECB, API, BASE) */
  source: "ECB" | "API" | "BASE";
}

/** @example {"currency":"USD","baseCurrency":"EUR","date":"2024-06-01","rate":1.18} */
export interface CurrencyRateUpsertRequest {
  currency: string;
  baseCurrency: string;
  /** @format date */
  date?: string;
  rate: number;
}

/** @example {"currency":"JPY","rate_source":"ECB"} */
export interface CurrencyRateSourceResult {
  currency: string;
  rate_source: "ECB" | "API" | "BASE";
}

export interface CustomerCreateRequest {
  /** The external ID of the customer */
  externalId?: string;
  /** The name of the customer */
  name?: string;
  /** A description of the customer */
  description?: string;
  /** The domain of the customer */
  domain?: string;
  /** The logo of the customer */
  logo?: string;
  /** The segment of the customer */
  segment?: string;
  /** The business ID of the customer */
  businessId?: string;
  /** The financial ID of the customer */
  financialId?: string;
  /** @example [{"relationship":"address","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"manager","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: (RelationshipCreateData & {
    /** The type of relationship to create */
    relationship?: "address" | "manager";
  })[];
}

export interface CustomerResponse {
  /** The ID of the customer */
  id?: string;
  /** The external ID of the customer */
  externalId?: string;
  /** The name of the customer */
  name?: string;
  /** A description of the customer */
  description?: string;
  /** The domain of the customer */
  domain?: string;
  /** The logo of the customer */
  logo?: string;
  /** The segment of the customer */
  segment?: string;
  /** The time the customer was created */
  createdAt?: string;
  /** The time the customer was last updated */
  updatedAt?: string;
  /** The ID of the address of the customer */
  addressId?: string;
  /** The managers of the customer */
  managers?: {
    /** The ID of the manager */
    id?: string;
  }[];
  /** The business ID of the customer */
  businessId?: string;
  /** The financial ID of the customer */
  financialId?: string;
}

export interface CvSummary {
  /**
   * CV ID
   * @format uuid
   */
  id: string;
  /**
   * Employee ID this CV belongs to
   * @format uuid
   */
  employeeId: string;
  /** Display name of the CV */
  name: string;
  /** Optional free-text description */
  description?: string | null;
  /** Lifecycle status of the CV. PRIMARY is the employee's main CV for the given language. */
  status: CvStatus;
  /** BCP-47 language code (e.g. "en", "fi") */
  language: string;
  /** Whether the CV is active (selectable in the UI) */
  active: boolean;
  /**
   * ID of the CV template used for PDF rendering
   * @format uuid
   */
  templateId?: string | null;
  /**
   * ID of the cached PDF file, if one has been generated
   * @format uuid
   */
  fileId?: string | null;
  /**
   * Timestamp the cached PDF was rendered
   * @format date-time
   */
  fileGeneratedAt?: string | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export type Cv = CvSummary & {
  /**
   * Structured CV content. The shape mirrors the CV editor in the
   * Agileday frontend.
   *
   * ## Constraints
   *
   * * **Unknown fields** are dropped silently by the OpenAPI binding
   *   before they reach the server-side validator. Only fields listed
   *   here are persisted.
   * * **Total size** — the encoded `data` JSON must fit in 1 MiB.
   * * **String lengths** — most string fields are capped at 256
   *   characters. Long-text fields (`summary`,
   *   `experience[].description`, `projects[].description`,
   *   `projects[].contribution`, `education[].description`,
   *   `trainings[].description`, `certificates[].description`) are
   *   capped at 10 000 characters.
   * * **Array sizes** — every array (languages, skills, projects,
   *   experience, …) is capped at 200 entries. `projects[].skills` is
   *   also capped at 200.
   * * **IDs are unique within each array** — duplicate `id` values
   *   in `languages`, `skills`, `projects`, etc. are rejected.
   * * **Dates** — every date field accepts an ISO-8601 calendar date
   *   (`YYYY-MM-DD`) or an RFC 3339 timestamp.
   *
   * ## Field semantics
   *
   * Skill ratings have three "kinds":
   *
   * * `coreSkills` — featured / hero skills shown prominently.
   * * `skills` — the broader skill list (grouped per `category`).
   * * `developmentSkills` / `managementSkills` — growth & leadership
   *   attributes.
   *
   * `skillCategoryOrder` controls the rendering order of skill
   * categories in the PDF; categories present in `skills` but absent
   * from `skillCategoryOrder` are appended in natural order.
   */
  data: CvData;
};

/** @example {"name":"English CV — full","description":"Primary anonymous CV for client proposals","status":"PRIMARY","language":"en","active":true,"templateId":"0a7d2b3a-1f00-4e7e-9c39-2cf5cf2cb1b2","data":{"name":"Ada Lovelace","email":"ada@example.com","title":"Senior Software Engineer","seniority":"Senior","phoneNumber":"+44 20 1234 5678","summary":"Senior engineer with 12+ years of experience in distributed\nsystems and developer tooling. Comfortable across the stack;\nprimary focus on backend services in Go and Rust.\n","avatar":"/api/v1/file/9b85a3e0-2c66-4b27-8e93-3d0c0e2c2e58","resumeName":"Ada Lovelace","careerStartDate":"2012-08-01","skillCategoryOrder":["Backend","Frontend","Infrastructure"],"languages":[{"id":"lang-en","name":"English","rating":5,"visible":true},{"id":"lang-fi","name":"Finnish","rating":4,"visible":true}],"coreSkills":[{"id":"skill-go","name":"Go","rating":5,"visible":true,"category":"Backend","experienceMonths":84},{"id":"skill-rust","name":"Rust","rating":4,"visible":true,"category":"Backend","experienceMonths":36}],"skills":[{"id":"skill-react","name":"React","rating":3.5,"visible":true,"category":"Frontend","experienceMonths":48},{"id":"skill-tf","name":"Terraform","rating":4,"visible":true,"category":"Infrastructure","experienceMonths":60}],"developmentSkills":[{"id":"skill-arch","name":"Software Architecture","rating":4.5,"visible":true}],"managementSkills":[{"id":"skill-mentoring","name":"Mentoring","rating":4,"visible":true}],"experience":[{"id":"exp-1","from":"2018-01-01","to":"2024-06-30","title":"Senior Backend Engineer","subtitle":"Acme Cloud Oy","description":"Built and operated a multi-tenant data ingestion platform.\nDesigned the sharding strategy and led the migration from\na monolith to event-driven services.\n","visible":true,"years":6.5,"months":78}],"projects":[{"id":"proj-1","from":"2022-04-01","to":"2024-06-30","title":"Realtime billing pipeline","subtitle":"Acme Cloud Oy","role":"Tech Lead","contribution":"Owned end-to-end design; on-call rotation lead; mentored\nthree juniors.\n","description":"Streaming usage-events pipeline handling ~1M events/sec\nwith sub-second invoicing latency.\n","confidential":false,"historyProject":false,"visible":true,"skills":[{"id":"skill-go","name":"Go","rating":5,"visible":true},{"id":"skill-kafka","name":"Kafka","rating":4,"visible":true}]}],"education":[{"id":"edu-1","from":"2008-09-01","to":"2012-06-30","title":"MSc Computer Science","subtitle":"University of Helsinki","description":"Specialisation in distributed systems.","visible":true}],"trainings":[{"id":"tr-1","from":"2021-03-01","to":"2021-03-05","title":"Kubernetes Certified Application Developer","subtitle":"Linux Foundation","visible":true}],"certificates":[{"id":"cert-1","from":"2023-09-01","title":"AWS Certified Solutions Architect — Associate","subtitle":"Amazon Web Services","visible":true}]}} */
export interface CreateCvRequest {
  /**
   * Display name of the CV (max 256 chars). Shown in the CV picker
   * in the Agileday UI. Suggested format: "Anonymous CV", "English
   * CV — full", "FI Architect CV".
   */
  name: string;
  /** Optional free-text description (max 256 chars). */
  description?: string;
  /** Lifecycle status of the CV. PRIMARY is the employee's main CV for the given language. */
  status?: CvStatus;
  /**
   * BCP-47 language code such as `"en"`, `"fi"`, `"sv"`. Used for
   * template selection and skill-translation lookups. Defaults to
   * `"en"` when omitted.
   */
  language?: string;
  /**
   * Whether the CV is active (selectable in the UI). Defaults to
   * `false`.
   */
  active?: boolean;
  /**
   * ID of the CV template used for PDF rendering. Required for PDF
   * download — if omitted, calls to `GET .../pdf` will fail until a
   * template is assigned via PATCH.
   * @format uuid
   */
  templateId?: string;
  /**
   * Structured CV content. The shape mirrors the CV editor in the
   * Agileday frontend.
   *
   * ## Constraints
   *
   * * **Unknown fields** are dropped silently by the OpenAPI binding
   *   before they reach the server-side validator. Only fields listed
   *   here are persisted.
   * * **Total size** — the encoded `data` JSON must fit in 1 MiB.
   * * **String lengths** — most string fields are capped at 256
   *   characters. Long-text fields (`summary`,
   *   `experience[].description`, `projects[].description`,
   *   `projects[].contribution`, `education[].description`,
   *   `trainings[].description`, `certificates[].description`) are
   *   capped at 10 000 characters.
   * * **Array sizes** — every array (languages, skills, projects,
   *   experience, …) is capped at 200 entries. `projects[].skills` is
   *   also capped at 200.
   * * **IDs are unique within each array** — duplicate `id` values
   *   in `languages`, `skills`, `projects`, etc. are rejected.
   * * **Dates** — every date field accepts an ISO-8601 calendar date
   *   (`YYYY-MM-DD`) or an RFC 3339 timestamp.
   *
   * ## Field semantics
   *
   * Skill ratings have three "kinds":
   *
   * * `coreSkills` — featured / hero skills shown prominently.
   * * `skills` — the broader skill list (grouped per `category`).
   * * `developmentSkills` / `managementSkills` — growth & leadership
   *   attributes.
   *
   * `skillCategoryOrder` controls the rendering order of skill
   * categories in the PDF; categories present in `skills` but absent
   * from `skillCategoryOrder` are appended in natural order.
   */
  data: CvData;
}

/**
 * Partial update. Tri-state semantics:
 *
 * * **omit** a field → leave the column unchanged,
 * * send an explicit **`null`** for a nullable field → clear the
 *   column (currently `description` and `templateId`),
 * * send a **value** → set the column.
 *
 * The nullable fields use the `nullable.Nullable[T]` codegen
 * wrapper so JSON-`null` and "absent" round-trip distinctly through
 * the API.
 */
export interface UpdateCvRequest {
  name?: string;
  description?: string | null;
  /** Lifecycle status of the CV. PRIMARY is the employee's main CV for the given language. */
  status?: CvStatus;
  language?: string;
  active?: boolean;
  /** @format uuid */
  templateId?: string | null;
  /**
   * Structured CV content. The shape mirrors the CV editor in the
   * Agileday frontend.
   *
   * ## Constraints
   *
   * * **Unknown fields** are dropped silently by the OpenAPI binding
   *   before they reach the server-side validator. Only fields listed
   *   here are persisted.
   * * **Total size** — the encoded `data` JSON must fit in 1 MiB.
   * * **String lengths** — most string fields are capped at 256
   *   characters. Long-text fields (`summary`,
   *   `experience[].description`, `projects[].description`,
   *   `projects[].contribution`, `education[].description`,
   *   `trainings[].description`, `certificates[].description`) are
   *   capped at 10 000 characters.
   * * **Array sizes** — every array (languages, skills, projects,
   *   experience, …) is capped at 200 entries. `projects[].skills` is
   *   also capped at 200.
   * * **IDs are unique within each array** — duplicate `id` values
   *   in `languages`, `skills`, `projects`, etc. are rejected.
   * * **Dates** — every date field accepts an ISO-8601 calendar date
   *   (`YYYY-MM-DD`) or an RFC 3339 timestamp.
   *
   * ## Field semantics
   *
   * Skill ratings have three "kinds":
   *
   * * `coreSkills` — featured / hero skills shown prominently.
   * * `skills` — the broader skill list (grouped per `category`).
   * * `developmentSkills` / `managementSkills` — growth & leadership
   *   attributes.
   *
   * `skillCategoryOrder` controls the rendering order of skill
   * categories in the PDF; categories present in `skills` but absent
   * from `skillCategoryOrder` are appended in natural order.
   */
  data?: CvData;
}

/**
 * Structured CV content. The shape mirrors the CV editor in the
 * Agileday frontend.
 *
 * ## Constraints
 *
 * * **Unknown fields** are dropped silently by the OpenAPI binding
 *   before they reach the server-side validator. Only fields listed
 *   here are persisted.
 * * **Total size** — the encoded `data` JSON must fit in 1 MiB.
 * * **String lengths** — most string fields are capped at 256
 *   characters. Long-text fields (`summary`,
 *   `experience[].description`, `projects[].description`,
 *   `projects[].contribution`, `education[].description`,
 *   `trainings[].description`, `certificates[].description`) are
 *   capped at 10 000 characters.
 * * **Array sizes** — every array (languages, skills, projects,
 *   experience, …) is capped at 200 entries. `projects[].skills` is
 *   also capped at 200.
 * * **IDs are unique within each array** — duplicate `id` values
 *   in `languages`, `skills`, `projects`, etc. are rejected.
 * * **Dates** — every date field accepts an ISO-8601 calendar date
 *   (`YYYY-MM-DD`) or an RFC 3339 timestamp.
 *
 * ## Field semantics
 *
 * Skill ratings have three "kinds":
 *
 * * `coreSkills` — featured / hero skills shown prominently.
 * * `skills` — the broader skill list (grouped per `category`).
 * * `developmentSkills` / `managementSkills` — growth & leadership
 *   attributes.
 *
 * `skillCategoryOrder` controls the rendering order of skill
 * categories in the PDF; categories present in `skills` but absent
 * from `skillCategoryOrder` are appended in natural order.
 */
export interface CvData {
  /** Person's full name. Required. Max 256 chars. */
  name: string;
  /** Optional contact email. Max 256 chars. */
  email?: string;
  /** Job title, e.g. "Senior Software Engineer". Max 256 chars. */
  title?: string;
  /** Seniority label, e.g. "Senior". Max 256 chars. */
  seniority?: string;
  /**
   * Free-text biographical summary rendered at the top of the CV.
   * Max 10 000 chars.
   */
  summary?: string;
  /** Phone number string. Max 256 chars. */
  phoneNumber?: string;
  /**
   * Either an absolute URL or a fileapi path (e.g.
   * `/api/v1/file/<uuid>`). Fileapi references are inlined as a
   * base64 data URI when the PDF is rendered. Max 10 000 chars.
   */
  avatar?: string;
  /**
   * Name printed in the PDF header / file name. Often equal to
   * `name` but may be anonymised. Max 256 chars.
   */
  resumeName?: string;
  /**
   * Date the person started their career. ISO-8601 (`YYYY-MM-DD`)
   * or RFC 3339 timestamp.
   */
  careerStartDate?: string;
  /**
   * Ordering of skill categories in the rendered PDF. Each entry
   * is a category name that appears in `skills[].category`.
   */
  skillCategoryOrder?: string[];
  /** Spoken languages with proficiency ratings. */
  languages?: CvRating[];
  /** Featured skills shown prominently in the PDF. */
  coreSkills?: CvRating[];
  /** Broader skill list, grouped by `category` in the rendered PDF. */
  skills?: CvRating[];
  /** Growth / personal-development competencies. */
  developmentSkills?: CvRating[];
  /** Leadership / management competencies. */
  managementSkills?: CvRating[];
  /** Work-history entries ordered newest-first. */
  experience?: CvExperience[];
  /** Project / assignment entries. */
  projects?: CvProject[];
  /** Education entries (degrees, schools). */
  education?: CvEvent[];
  /** Trainings, courses, workshops. */
  trainings?: CvEvent[];
  /** Professional certifications. */
  certificates?: CvEvent[];
}

/**
 * A scored attribute — used for languages, core skills, broader
 * skills, development competencies, management competencies, and
 * project-level skill associations.
 *
 * IDs must be unique within their enclosing array; rating must be
 * between 0 and 5 (decimals like 4.5 are allowed and rendered as
 * half-stars in the PDF).
 */
export interface CvRating {
  /**
   * Stable client-provided identifier. Must be unique within the
   * enclosing array. Max 256 chars.
   */
  id: string;
  /** Display name (e.g. "Go", "English"). Max 256 chars. */
  name: string;
  /**
   * Score in the closed interval `[0, 5]`. Half ratings (e.g. 4.5)
   * are accepted and rendered as half-stars in the PDF.
   * @format double
   * @min 0
   * @max 5
   */
  rating: number;
  /**
   * Whether to show this item in the rendered PDF. Hidden items
   * are kept in the JSON so the user can re-enable them later.
   */
  visible: boolean;
  /**
   * Optional skill category. Used in `skills[]` to group entries
   * in the rendered PDF; `data.skillCategoryOrder` controls the
   * display order. Max 256 chars.
   */
  category?: string;
  /**
   * Optional accumulated experience with this skill, in whole
   * months.
   * @min 0
   */
  experienceMonths?: number;
  /** A time-bounded work-history entry. */
  experience?: CvExperience;
}

/** A time-bounded work-history entry. */
export interface CvExperience {
  /** Unique within `experience[]`. Max 256 chars. */
  id: string;
  /** ISO-8601 (`YYYY-MM-DD`) or RFC 3339 start date. */
  from?: string;
  /**
   * ISO-8601 (`YYYY-MM-DD`) or RFC 3339 end date. Omit for an
   * ongoing role.
   */
  to?: string;
  /** Role title. Required. Max 256 chars. */
  title: string;
  /** Free-text subtitle, typically the employer. Max 256 chars. */
  subtitle?: string;
  /** Free-text description of the role. Max 10 000 chars. */
  description?: string;
  /** Whether to render this entry in the PDF. */
  visible: boolean;
  /**
   * Optional precomputed duration in years (e.g. 6.5). Some
   * templates display this; others derive it from `from`/`to`.
   * @format double
   * @min 0
   */
  years?: number;
  /**
   * Optional precomputed duration in whole months.
   * @min 0
   */
  months?: number;
}

/** A client / internal project the person worked on. */
export interface CvProject {
  /** Unique within `projects[]`. Max 256 chars. */
  id: string;
  /** ISO-8601 or RFC 3339 start date. */
  from?: string;
  /** ISO-8601 or RFC 3339 end date. Omit for ongoing projects. */
  to?: string;
  /** Project name. Required. Max 256 chars. */
  title: string;
  /** Typically the client/customer name. Max 256 chars. */
  subtitle?: string;
  /** Free-text description. Max 10 000 chars. */
  description?: string;
  /**
   * Role on the project (e.g. "Tech Lead", "Frontend Developer").
   * Max 256 chars.
   */
  role?: string;
  /**
   * Free-text description of the person's specific contribution.
   * Max 10 000 chars.
   */
  contribution?: string;
  /**
   * When true, the rendered PDF anonymises customer-identifying
   * details.
   */
  confidential?: boolean;
  /**
   * Optional flag for projects predating the current employer.
   * Templates may render these in a separate section.
   */
  historyProject?: boolean;
  /** Whether to render this entry in the PDF. */
  visible: boolean;
  /**
   * Skills associated with this specific project. Capped at 200
   * entries; each `id` must be unique within this array (it does
   * not need to match ids in `data.skills`).
   */
  skills?: CvRating[];
}

/**
 * A dated event entry shared by `education`, `trainings`, and
 * `certificates`.
 */
export interface CvEvent {
  /** Unique within its enclosing array. Max 256 chars. */
  id: string;
  /** ISO-8601 or RFC 3339 start date. */
  from?: string;
  /** ISO-8601 or RFC 3339 end date. Omit for single-day events. */
  to?: string;
  /**
   * Event title (degree name, training name, certificate name).
   * Required. Max 256 chars.
   */
  title: string;
  /** School / training provider / issuing body. Max 256 chars. */
  subtitle?: string;
  /** Free-text description. Max 10 000 chars. */
  description?: string;
  /** Whether to render this entry in the PDF. */
  visible: boolean;
}

export interface ListCVTemplateResourcesResponse {
  resources: CVTemplateResource[];
}

export interface CVTemplateResource {
  /** @format uuid */
  id: string;
  /** @format uuid */
  fileId: string;
  name: string;
  resourceType: string;
  fileName: string;
  fileSize: number;
  contentType: string;
  /** @format date-time */
  createdAt: string;
}

export interface CVTemplateResourceUploadRequest {
  name: string;
  resourceType: "image" | "font";
  /** @format binary */
  file: File;
}

export interface CVTemplateResourceUploadResponse {
  /** @format uuid */
  id: string;
  /** @format uuid */
  fileId: string;
}

export interface CVTemplateResourceErrorResponse {
  message: string;
}

/**
 * Per-interval actuals values for an employee. Used at the employee-aggregate level
 * (summed across the employee's openings), the per-opening level (the employee's logged
 * hours on a single opening), and the group-aggregate level (summed across all employees
 * in a team / business unit / country).
 */
export interface EmployeeActualsInterval {
  /**
   * Logged hours expressed as a percentage of the employee's working capacity for the
   * interval. allocation = logged_hours / capacity_hours × 100 (i.e. fte × 100), where
   * capacity_hours is the country-aware per-(country, interval) figure — workdays
   * (excluding holidays for the employee's country) × workingMinutes / 60. Two
   * employees in the same country share the same capacity for the same interval; an
   * employee with no current country mapping has null allocation (capacity unknown).
   * e.g. 32h logged when capacity is 40h → 80; 8h logged when capacity is 40h → 20.
   * At group level allocation is additive — the sum of the group's per-employee
   * allocations (so 3 employees at 30, 40, 80 gives a group allocation of 150).
   * Mirrors how hours and fte aggregate across the group.
   * @format float
   */
  allocation?: number;
  /**
   * Logged hours
   * @format float
   */
  hours?: number;
  /**
   * FTE based on logged hours (logged hours / capacity hours)
   * @format float
   */
  fte?: number;
  /**
   * The first day in the month for this interval (only returned if intervalType is month)
   * @format date
   */
  month?: string;
  /**
   * The week start date for this interval (only returned if intervalType is week)
   * @format date
   */
  week?: string;
  /**
   * True when the employee's employment range does not fully cover this interval
   * (Employee.startDate is after the interval start, or Employee.endDate is before
   * the interval end).
   */
  unemployedError?: boolean;
  /**
   * True when the cell represents (or, at the employee-aggregate level, overlaps)
   * a pending absence — an absence reservation where the employee is on the
   * participant list but no ReservationContract has been created yet. Surfaces on
   * employee-aggregate cells, group-aggregate cells, and on per-absence cells
   * (`absences[*].actuals`). Per-opening cells use
   * `EmployeeActualsOpeningInterval`, which omits this field, because absences are
   * routed to `absences[]` rather than `openings[]`.
   */
  unapprovedAbsenceError?: boolean;
}

/**
 * Per-interval actuals values for a single opening attributed to the employee.
 * Distinct from `EmployeeActualsInterval` because per-opening cells never carry
 * `unapprovedAbsenceError` — that flag describes the employee's absence state, not the
 * opening's, and absence-typed entries are surfaced via `absences[]` (which uses the
 * full `EmployeeActualsInterval`).
 */
export interface EmployeeActualsOpeningInterval {
  /** @format float */
  allocation?: number;
  /** @format float */
  hours?: number;
  /** @format float */
  fte?: number;
  /** @format date */
  month?: string;
  /** @format date */
  week?: string;
  unemployedError?: boolean;
}

export interface EmployeeActualsOpening {
  /**
   * Reservation (opening) id
   * @format uuid
   */
  id?: string;
  /**
   * True when the employee is the contractee on this opening (linked via
   * ReservationContract). False when the employee is only a candidate (linked via
   * ReservationParticipant) and the opening has no contract for them. Only contracted
   * project openings can carry actuals data.
   */
  contracted?: boolean;
  /** Opening description */
  description?: string;
  /** @format uuid */
  projectlikeId?: string;
  projectlikeName?: string;
  /**
   * Projectlike type for this opening. Always one of project / opportunity types;
   * ABSENCE-typed entries surface in the response's `absences` array, not here.
   */
  projectlikeType?: "INTERNAL" | "EXTERNAL" | "OPPORTUNITY" | "IDLE";
  /** Name of the customer linked to this opening's projectlike. */
  customerName?: string;
  /** Project stage (for non-opportunity projectlikes) */
  projectStage?: string;
  /** Opportunity status (for opportunity projectlikes). Opportunity openings carry no actuals data. */
  opportunityStatus?: string;
  /**
   * Opportunity probability in percent (for opportunity projectlikes).
   * @format float
   */
  probability?: number;
  /**
   * Opening start date
   * @format date
   */
  startDate?: string;
  /**
   * Opening end date
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  roleId?: string;
  /** Name of the opening's role */
  roleName?: string;
  /** @format uuid */
  seniorityId?: string;
  /** @format uuid */
  regionId?: string;
  /** Skills on this opening */
  skills?: EmployeeActualsOpeningSkill[];
  /** Labels attached to this opening */
  labels?: EmployeeActualsOpeningLabel[];
  /**
   * Per-interval logged hours for this opening, attributed to the current employee.
   * Keyed by date string (e.g., "2025-04-01"). Empty for opportunity openings and for
   * openings the employee is not contracted to. Cells use
   * `EmployeeActualsOpeningInterval` (no `unapprovedAbsenceError`).
   */
  actuals?: Record<string, EmployeeActualsOpeningInterval>;
}

/**
 * An absence opening the employee is linked to. Same scalar fields as
 * `EmployeeActualsOpening`, but `actuals` cells use the full `EmployeeActualsInterval`
 * which carries `unapprovedAbsenceError` — true when the employee is on the
 * participant list but no ReservationContract has been created for them.
 */
export type EmployeeActualsAbsence = EmployeeActualsOpening & {
  projectlikeType?: "ABSENCE";
  /** Per-interval logged hours for this absence opening, attributed to the current employee. */
  actuals?: Record<string, EmployeeActualsInterval>;
};

export interface EmployeeActualsOpeningSkill {
  /** @format uuid */
  id?: string;
  name?: string;
}

export interface EmployeeActualsOpeningLabel {
  /** @format uuid */
  id?: string;
  name?: string;
  description?: string;
  category?: string;
  color?: string;
  labelType?: string;
}

/**
 * Per-interval allocation values for an employee. Used at the employee-aggregate
 * level (summed across the employee's linked openings), on absence entries
 * (`absences[*].allocations`), and at the group-aggregate level (summed across all
 * employees in a team / business unit / country). For per-opening cells use
 * `EmployeeAllocationOpeningInterval` — opening cells never carry
 * `unapprovedAbsenceError` because absences never appear in `openings[]`.
 */
export interface EmployeeAllocationInterval {
  /**
   * Allocation percentage
   * @format float
   */
  allocation?: number;
  /**
   * Allocated hours
   * @format float
   */
  hours?: number;
  /**
   * Allocation percentage attributable to openings where the employee is contractee
   * @format float
   */
  contractedAllocation?: number;
  /**
   * Allocated hours attributable to openings where the employee is contractee
   * @format float
   */
  contractedHours?: number;
  /**
   * Weighted allocation percentage (allocation * probability / 100)
   * @format float
   */
  weighted?: number;
  /**
   * Weighted hours (hours * probability / 100)
   * @format float
   */
  weightedHours?: number;
  /**
   * FTE (allocation / 100)
   * @format float
   */
  fte?: number;
  /**
   * Contracted FTE (contractedAllocation / 100)
   * @format float
   */
  contractedFte?: number;
  /**
   * Weighted FTE (weighted / 100)
   * @format float
   */
  weightedFte?: number;
  /**
   * The first day in the month for this interval (only returned if intervalType is month)
   * @format date
   */
  month?: string;
  /**
   * The week start date for this interval (only returned if intervalType is week)
   * @format date
   */
  week?: string;
  /**
   * True when the employee's employment range does not fully cover this interval
   * (Employee.startDate is after the interval start, or Employee.endDate is before
   * the interval end).
   */
  unemployedError?: boolean;
  /**
   * True when the employee is over-allocated across all their contracted openings
   * in this interval — i.e. their total contracted allocation exceeds 110
   * (100% max allocation + 10% tolerance).
   */
  insufficientCapacityError?: boolean;
  /**
   * True when the cell represents (or, at the employee-aggregate level, overlaps)
   * a pending absence — an absence reservation where the employee is on the
   * participant list but no ReservationContract has been created yet. Surfaces on
   * both employee-aggregate cells and on per-absence cells (`absences[*].allocations`).
   * The underlying allocation hours from the pending absence still contribute to the
   * totals.
   */
  unapprovedAbsenceError?: boolean;
}

/**
 * Per-interval allocation values for a single opening attributed to the employee.
 * Distinct from `EmployeeAllocationInterval` because per-opening cells never carry
 * `unapprovedAbsenceError` — that flag describes the employee's absence state, not the
 * opening's, and absence-typed openings are routed to `absences[]` (which uses the full
 * `EmployeeAllocationInterval`) rather than `openings[]`.
 */
export interface EmployeeAllocationOpeningInterval {
  /** @format float */
  allocation?: number;
  /** @format float */
  hours?: number;
  /** @format float */
  contractedAllocation?: number;
  /** @format float */
  contractedHours?: number;
  /** @format float */
  weighted?: number;
  /** @format float */
  weightedHours?: number;
  /** @format float */
  fte?: number;
  /** @format float */
  contractedFte?: number;
  /** @format float */
  weightedFte?: number;
  /** @format date */
  month?: string;
  /** @format date */
  week?: string;
  unemployedError?: boolean;
  insufficientCapacityError?: boolean;
}

export interface EmployeeAllocationOpening {
  /**
   * Reservation (opening) id
   * @format uuid
   */
  id?: string;
  /**
   * True when the employee is the contractee on this opening (linked via
   * ReservationContract). False when the employee is only a candidate (linked via
   * ReservationParticipant) and the opening has no contract for them.
   */
  contracted?: boolean;
  /** Opening description */
  description?: string;
  /** @format uuid */
  projectlikeId?: string;
  projectlikeName?: string;
  projectlikeType?:
    | "INTERNAL"
    | "EXTERNAL"
    | "ABSENCE"
    | "OPPORTUNITY"
    | "IDLE";
  /** Name of the customer linked to this opening's projectlike. */
  customerName?: string;
  /** Project stage (for non-opportunity projectlikes) */
  projectStage?: string;
  /** Opportunity status (for opportunity projectlikes) */
  opportunityStatus?: string;
  /**
   * Opportunity probability in percent (for opportunity projectlikes)
   * @format float
   */
  probability?: number;
  /**
   * Opening start date
   * @format date
   */
  startDate?: string;
  /**
   * Opening end date
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  roleId?: string;
  /** Name of the opening's role */
  roleName?: string;
  /** @format uuid */
  seniorityId?: string;
  /** @format uuid */
  regionId?: string;
  /** Skills on this opening */
  skills?: EmployeeAllocationOpeningSkill[];
  /**
   * Per-interval allocation for this opening, attributed to the current employee.
   * Keyed by date string (e.g., "2025-04-01"). Cells use
   * `EmployeeAllocationOpeningInterval` (no `unapprovedAbsenceError`) — see the
   * absences[] schema for the absence-flavoured variant.
   */
  allocations?: Record<string, EmployeeAllocationOpeningInterval>;
}

/**
 * An ABSENCE-typed opening as it appears in `absences[]`. Identity fields are identical
 * to `EmployeeAllocationOpening`; the only difference is that per-interval cells use
 * the full `EmployeeAllocationInterval`, which carries `unapprovedAbsenceError` — true
 * when the absence has no ReservationContract for the employee.
 */
export type EmployeeAllocationAbsence = EmployeeAllocationOpening & {
  /** Per-interval allocation for this absence, attributed to the current employee. */
  allocations?: Record<string, EmployeeAllocationInterval>;
};

export interface EmployeeAllocationOpeningSkill {
  /** @format uuid */
  id?: string;
  name?: string;
}

/**
 * Per-interval deviation values. Used at the employee-aggregate level (summed across
 * the employee's contracted openings + unplanned project hours), the per-opening
 * level, the per-projectlike level (absences / unplannedWork), and the
 * group-aggregate level.
 *
 * `deviation` is signed `(logged − planned) / planned × 100`. Omitted when planned = 0
 * (e.g. unplanned project work) — there is no plan to deviate from.
 */
export interface EmployeeDeviationsInterval {
  /**
   * Signed deviation as a percentage of planned hours: (logged − planned) / planned × 100.
   * Omitted when planned is 0 (no plan to deviate from).
   * @format float
   */
  deviation?: number;
  /**
   * Signed deviation in hours: logged − planned.
   * @format float
   */
  deviationHours?: number;
  /**
   * Signed deviation as FTE: (logged − planned) / capacity_hours. capacity_hours is
   * the country-aware per-(country, interval) figure (workdays × workingMinutes / 60).
   * @format float
   */
  deviationFte?: number;
  /**
   * Planned (allocated) hours for this interval.
   * @format float
   */
  planned?: number;
  /**
   * Logged hours for this interval.
   * @format float
   */
  logged?: number;
  /**
   * First day of the month (only when intervalType=month).
   * @format date
   */
  month?: string;
  /**
   * Week start date (only when intervalType=week).
   * @format date
   */
  week?: string;
  /** True when the employee's employment range does not fully cover this interval. */
  unemployedError?: boolean;
  /**
   * True when the cell represents (or, at the employee-aggregate level, overlaps)
   * a pending absence — an absence reservation where the employee is on the
   * participant list but no ReservationContract has been created yet. Surfaces on
   * employee-aggregate cells, group-aggregate cells, and on per-absence cells
   * (`absences[*].deviations`). Per-opening cells use
   * `EmployeeDeviationsOpeningInterval`, which omits this field.
   */
  unapprovedAbsenceError?: boolean;
}

/**
 * Per-interval deviation values for a single opening attributed to the employee.
 * Distinct from `EmployeeDeviationsInterval` because per-opening cells never carry
 * `unapprovedAbsenceError` — that flag describes the employee's absence state, not the
 * opening's, and absence-typed entries are surfaced via `absences[]` (which uses the
 * full `EmployeeDeviationsInterval`).
 */
export interface EmployeeDeviationsOpeningInterval {
  /** @format float */
  deviation?: number;
  /** @format float */
  deviationHours?: number;
  /** @format float */
  deviationFte?: number;
  /** @format float */
  planned?: number;
  /** @format float */
  logged?: number;
  /** @format date */
  month?: string;
  /** @format date */
  week?: string;
  unemployedError?: boolean;
}

/**
 * An opening the employee is linked to, with per-interval deviation values.
 * Both contracted openings (contracted=true, planned hours derived from the
 * employee's allocation) and candidate-only openings (contracted=false, planned
 * hours = 0) surface here. Candidate openings carry no meaningful deviation —
 * they exist so the FE can render the opening in the employee's row, and their
 * `deviations` field is omitted entirely (no per-interval cells).
 */
export interface EmployeeDeviationsOpening {
  /**
   * Reservation (opening) id
   * @format uuid
   */
  id?: string;
  /**
   * True when the employee is the contractee on this opening (allocation rows
   * keyed to their employee id). False when the employee is only on the participant
   * list and the opening has no contractee yet — `planned` is 0 and the entire
   * `deviations` map is omitted from the response.
   */
  contracted?: boolean;
  description?: string;
  /** @format uuid */
  projectlikeId?: string;
  projectlikeName?: string;
  projectlikeType?: "INTERNAL" | "EXTERNAL" | "OPPORTUNITY" | "IDLE";
  /** Name of the customer linked to this opening's projectlike. */
  customerName?: string;
  projectStage?: string;
  opportunityStatus?: string;
  /** @format float */
  probability?: number;
  /** @format date */
  startDate?: string;
  /** @format date */
  endDate?: string;
  /** @format uuid */
  roleId?: string;
  roleName?: string;
  /** @format uuid */
  seniorityId?: string;
  /** @format uuid */
  regionId?: string;
  skills?: EmployeeDeviationsOpeningSkill[];
  labels?: EmployeeDeviationsOpeningLabel[];
  /**
   * Per-interval deviation rows for this opening, keyed by date string. Cells use
   * `EmployeeDeviationsOpeningInterval` (no `unapprovedAbsenceError`).
   */
  deviations?: Record<string, EmployeeDeviationsOpeningInterval>;
}

/**
 * An absence opening the employee is linked to. Same scalar fields as
 * `EmployeeDeviationsOpening`, but `deviations` cells use the full
 * `EmployeeDeviationsInterval` which carries `unapprovedAbsenceError` — true when the
 * employee is on the participant list but no ReservationContract has been created.
 */
export type EmployeeDeviationsAbsence = EmployeeDeviationsOpening & {
  projectlikeType?: "ABSENCE";
  /** Per-interval deviation rows for this absence opening, keyed by date string. */
  deviations?: Record<string, EmployeeDeviationsInterval>;
};

export interface EmployeeDeviationsOpeningSkill {
  /** @format uuid */
  id?: string;
  name?: string;
}

export interface EmployeeDeviationsOpeningLabel {
  /** @format uuid */
  id?: string;
  name?: string;
  description?: string;
  category?: string;
  color?: string;
  labelType?: string;
}

export interface EmployeeCreateRequest {
  /** @format uuid */
  externalId?: string;
  firstName: string;
  lastName?: string;
  description?: string;
  externalDescription?: string;
  title?: string;
  salutation?: string;
  email: string;
  phone?: string;
  /** Avatar URL (deprecated, use /api/v1/avatar/:employee_id instead) */
  avatar?: string;
  avatarFileId?: string;
  office?: string;
  nationality?: string;
  rotation?: string;
  rotationDescription?: string;
  dream?: string;
  githubHandle?: string;
  slackHandle?: string;
  linkedinHandle?: string;
  twitterHandle?: string;
  stackOverflowHandle?: string;
  startDate?: string;
  endDate?: string;
  birthDate?: string;
  /** @format date */
  careerStartDate?: string;
  disabled?: boolean;
  segment?: string;
  loginType?: "password" | "SSO";
  /** Used primarily in SCIM integrations */
  userName?: string;
  /** Whether the employee uses flex hours */
  useFlexHours?: boolean;
  /** Permission for using employee information in marketing materials */
  marketingConsent?: boolean | null;
  /** @example [{"relationship":"region","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"skill","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: (RelationshipCreateData & {
    /** The type of relationship to create */
    relationship?:
      | "seniority"
      | "businessUnit"
      | "company"
      | "primaryTeam"
      | "supervisor"
      | "address"
      | "role"
      | "team"
      | "skill"
      | "certificate"
      | "label"
      | "region";
  })[];
  /** Staffing notes for the employee. Requires sales_admin or higher permissions. Send empty string to clear. */
  staffingNotes?: string | null;
  AccessRoles?: (
    | "administrator"
    | "hr_admin"
    | "staffing_admin"
    | "project_admin"
    | "sales_admin"
    | "employee"
    | "subcontractor"
    | "recruit"
  )[];
}

/** Schema for updating an employee. Unlike EmployeeCreateRequest, no fields are required for updates. */
export type EmployeeUpdateRequest = EmployeeCreateRequest;

export interface EmployeeCost {
  /** @format uuid */
  id?: string;
  /** @format uuid */
  employeeId?: string;
  hourlyCost?: number;
  /** ISO 4217 currency code */
  currency?: string;
  /** @format date */
  startDate?: string;
}

export type UpdateEmployeeCost = {
  hourlyCost?: number;
  /** ISO 4217 currency code */
  currencyCode?: string;
  /** @format date */
  startDate?: string;
  /** @format uuid */
  id?: string;
}[];

export type CreateEmployeeCost = {
  hourlyCost?: number;
  /** ISO 4217 currency code */
  currencyCode?: string;
  /** @format date */
  startDate?: string;
}[];

export type EmployeeCostResponse = EmployeeCost[];

export interface EmployeeResponse {
  /** @format uuid */
  id?: string;
  externalId?: string;
  name?: string;
  firstName?: string;
  lastName?: string;
  description?: string;
  externalDescription?: string;
  title?: string;
  salutation?: string;
  email?: string;
  phone?: string;
  /** Avatar URL (deprecated, use /api/v1/avatar/:employee_id instead) */
  avatar?: string;
  avatarFileId?: string;
  office?: string;
  nationality?: string;
  rotation?: string;
  rotationDescription?: string;
  dream?: string;
  githubHandle?: string;
  slackHandle?: string;
  linkedinHandle?: string;
  twitterHandle?: string;
  stackOverflowHandle?: string;
  startDate?: string;
  endDate?: string;
  birthDate?: string;
  /** @format date */
  careerStartDate?: string;
  disabled?: boolean;
  segment?: string;
  loginType?: string;
  /** Whether the employee uses flex hours */
  useFlexHours?: boolean;
  /** Permission for using employee information in marketing materials */
  marketingConsent?: boolean | null;
  createdAt?: string;
  updatedAt?: string;
  /** @format uuid */
  seniorityId?: string;
  /** @format uuid */
  businessUnitId?: string;
  /** @format uuid */
  companyId?: string;
  /** @format uuid */
  primaryTeamId?: string;
  /** @format uuid */
  supervisorId?: string;
  /** @format uuid */
  address?: string;
  /** @format uuid */
  regionId?: string;
  /** UserName is primarily used in SCIM integrations */
  userName?: string;
  accessRoles?: {
    role?: string;
  }[];
  roles?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  teams?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  skills?: {
    /** @format uuid */
    id?: string;
    /** @format float */
    proficiency?: number;
    /** @format float */
    motivation?: number;
    name?: string;
    category?: string;
    externalId?: string;
    isCoreSkill?: boolean;
    visibleInCv?: boolean;
    /** Computed experience duration based on pastExperience */
    experience?: string;
    updatedAt?: string;
    createdAt?: string;
  }[];
  certificates?: {
    /** @format uuid */
    id?: string;
    name?: string;
    description?: string;
    issuer?: string;
    issued?: string;
    expires?: string;
  }[];
  experiences?: {
    /** @format uuid */
    id?: string;
  }[];
  employeeCosts?: EmployeeCost[];
  /** Staffing notes for the employee (only visible to users with sales_admin or higher permissions) */
  staffingNotes?: string | null;
  labels?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
}

export interface MarketingConsentRequest {
  /** Whether the employee consents to marketing communications */
  marketingConsent: boolean;
}

export interface MarketingConsentResponse {
  /**
   * The employee ID
   * @format uuid
   */
  employeeId: string;
  /** The current marketing consent status */
  marketingConsent: boolean | null;
}

export interface EmployeeResponseV2 {
  /** @format uuid */
  id: string;
  /** Caller-supplied external identifier for integration mapping. */
  externalId?: string | null;
  name: string;
  firstName: string;
  lastName?: string | null;
  salutation?: string | null;
  /** @format email */
  email: string;
  phone?: string | null;
  title?: string | null;
  description?: string | null;
  externalDescription?: string | null;
  /**
   * Use with `/api/v1/file/:id` to fetch the avatar image. The deprecated `avatar` URL field from v1 is omitted in v2.
   * @format uuid
   */
  avatarFileId?: string | null;
  office?: string | null;
  /** Employee nationality (free text). For payroll-relevant country see `businessCountry`. */
  nationality?: string | null;
  /** @format date */
  rotation?: string | null;
  rotationDescription?: string | null;
  dream?: string | null;
  githubHandle?: string | null;
  slackHandle?: string | null;
  linkedinHandle?: string | null;
  twitterHandle?: string | null;
  stackOverflowHandle?: string | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  /** @format date */
  birthDate?: string | null;
  /** @format date */
  careerStartDate?: string | null;
  disabled: boolean;
  segment: "EMPLOYEE" | "SUBCONTRACTOR" | "RECRUIT";
  useFlexHours: boolean;
  /** Permission for using employee information in marketing materials. */
  marketingConsent?: boolean | null;
  /** @format uuid */
  seniorityId?: string | null;
  /** @format uuid */
  businessUnitId?: string | null;
  /** @format uuid */
  companyId?: string | null;
  /** @format uuid */
  primaryTeamId?: string | null;
  /** @format uuid */
  supervisorId?: string | null;
  /** @format uuid */
  regionId?: string | null;
  /** Username, primarily used in SCIM integrations. */
  userName?: string | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /**
   * Resolved business country for the employee. Always present —
   * falls back to the organization default when no explicit assignment exists.
   */
  businessCountry: EmployeeBusinessCountrySummaryV2;
}

/**
 * Resolved business country for the employee. Always present —
 * falls back to the organization default when no explicit assignment exists.
 */
export interface EmployeeBusinessCountrySummaryV2 {
  /**
   * Business country assignment ID. Equals the employee ID when using the organization default.
   * @format uuid
   */
  id: string;
  /** Country ID (ISO 3166-1 alpha-2). */
  countryId: string;
  countryName: string;
  /** Standard working minutes per day for the country. */
  workingMinutes: number;
  /**
   * Start date of the assignment. Null when using the organization default.
   * @format date
   */
  startDate?: string | null;
  /** True when the employee is using the organization default business country. */
  isDefault: boolean;
}

export interface EmployeeBusinessCountryResponse {
  /**
   * Business country ID (equals employeeId when using the organization default)
   * @format uuid
   */
  id: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /** Country ID (ISO 3166-1 alpha-2) */
  countryId: string;
  /** Country name */
  countryName: string;
  /** Standard working minutes per day for the country */
  workingMinutes: number;
  /**
   * Start date of the assignment. Null when using the organization default.
   * @format date
   */
  startDate?: string | null;
  /** Whether the employee is using the organization default business country */
  isDefault: boolean;
  /**
   * Creation timestamp. Null when using the organization default.
   * @format date-time
   */
  createdAt?: string | null;
  /**
   * Last update timestamp. Null when using the organization default.
   * @format date-time
   */
  updatedAt?: string | null;
}

export interface CreateEmployeeBusinessCountryRequest {
  /** Country ID (ISO 3166-1 alpha-2) */
  countryId: string;
  /**
   * Start date of the assignment. Defaults to today if not provided.
   * @format date
   */
  startDate?: string;
}

export interface UpdateEmployeeBusinessCountryRequest {
  /** Country ID (ISO 3166-1 alpha-2) */
  countryId?: string;
  /**
   * Start date of the assignment
   * @format date
   */
  startDate?: string;
}

export interface EmployeeBusinessCountryHistoryEntry {
  /**
   * Business country assignment ID
   * @format uuid
   */
  id: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /** Country ID (ISO 3166-1 alpha-2) */
  countryId: string;
  /** Country name */
  countryName: string;
  /** Standard working minutes per day for the country */
  workingMinutes: number;
  /**
   * Start date of the assignment. Null for the default entry.
   * @format date
   */
  startDate?: string | null;
  /**
   * End date of the assignment. Null if this is the current assignment.
   * @format date
   */
  endDate?: string | null;
  /** Whether this entry represents the organization default */
  isDefault: boolean;
}

export interface StaffingHistoryRowV2 {
  /**
   * Opening ID the candidacy belongs to.
   * @format uuid
   */
  openingId: string;
  /**
   * ID of the parent project or opportunity.
   * @format uuid
   */
  projectId: string;
  /** Name of the parent project or opportunity. */
  projectName: string;
  /** Type of the parent. PROJECT covers INTERNAL and EXTERNAL; ABSENCE and IDLE are excluded from the response. */
  projectType: "PROJECT" | "OPPORTUNITY";
  /**
   * Customer the project is associated with. Null when the project has no customer.
   * @format uuid
   */
  customerId?: string | null;
  /** Customer name. Null when the project has no customer. */
  customerName?: string | null;
  /**
   * Role required by the opening. Null when no role is set.
   * @format uuid
   */
  roleId?: string | null;
  /** Role name. Null when no role is set. */
  roleName?: string | null;
  /** Seniority required by the opening. Null when no seniority is set. */
  seniorityName?: string | null;
  /**
   * Reservation start date. Null when not yet set.
   * @format date
   */
  startDate?: string | null;
  /**
   * Reservation end date. Null when not yet set.
   * @format date
   */
  endDate?: string | null;
  /** OPEN — opening is still open. LOST — the parent project/opportunity was lost. FILLED — someone other than this employee was contracted. */
  status: "OPEN" | "LOST" | "FILLED";
  /** Tenant-configured candidate kanban stage. Omitted from the response when the caller is the employee themselves; populated when the caller has opening:full_read. */
  candidateStage?: string | null;
  /** Internal freetext note recorded on the candidacy. */
  candidateNote?: string | null;
  /**
   * Buy rate set on the candidacy. Returned only when the caller has opening:full_read; null on self-view.
   * @format double
   */
  buyRate?: number | null;
  /**
   * Sell rate set on the candidacy. Returned only when the caller has opening:full_read; null on self-view.
   * @format double
   */
  sellRate?: number | null;
  /** Currency code for buyRate and sellRate. Returned only when the caller has opening:full_read; null on self-view. */
  currencyCode?: string | null;
  /**
   * Won/lost reason recorded on the parent project/opportunity. Typically populated when status is LOST.
   * @format uuid
   */
  wonLostReasonId?: string | null;
  /** Won/lost reason name. Typically populated when status is LOST. */
  wonLostReasonName?: string | null;
  /**
   * Date the candidacy was created. This is the field the candidacy_date_from / candidacy_date_to query parameters filter on.
   * @format date
   */
  candidacyCreatedAt: string;
}

export interface EmployeeProfileHealthResponse {
  /**
   * The employee the health row belongs to.
   * @format uuid
   */
  employeeId: string;
  /** idle = score is current; recomputing = a debounced run is scheduled or in flight; failed = the last run errored. */
  state: "idle" | "recomputing" | "failed";
  /**
   * Profile health score from 0 to 100. Null until the first successful run.
   * @min 0
   * @max 100
   */
  score?: number | null;
  /** Markdown report covering strengths and concrete improvement suggestions. */
  description?: string | null;
  /**
   * When the current score was produced.
   * @format date-time
   */
  computedAt?: string | null;
  /** Identifier of the agent that produced the score (provenance). */
  agentName?: string | null;
  /**
   * ADK session id of the run that produced the current score.
   * @format uuid
   */
  sessionId?: string | null;
}

export interface ExperienceRowV2 {
  /**
   * Experience ID.
   * @format uuid
   */
  id: string;
  /** Caller-supplied external identifier for integration mapping. */
  externalId?: string | null;
  /**
   * ID of the employee this experience belongs to.
   * @format uuid
   */
  employeeId: string;
  /**
   * Experience category.
   * - WORK: paid roles outside Agileday-tracked projects.
   * - PROJECT: project history (may carry extra detail fields).
   * - EDUCATION: degrees, certificates, schools.
   * - TRAINING: courses, workshops.
   */
  experienceType: ExperienceTypeV2;
  /** Title, name, or designation of the experience (e.g. degree name, training course, role title). */
  title?: string | null;
  /** Company, school, or organization associated with the experience. */
  company?: string | null;
  /** Free-form description. */
  description?: string | null;
  /**
   * Start date.
   * @format date
   */
  startDate?: string | null;
  /**
   * End date. Null if ongoing.
   * @format date
   */
  endDate?: string | null;
  /** Whether this experience is exposed on the employee's CV. */
  visibleInCv: boolean;
  /**
   * Creation timestamp.
   * @format date-time
   */
  createdAt: string;
  /**
   * Last update timestamp.
   * @format date-time
   */
  updatedAt: string;
  /** PROJECT only — whether this project is confidential. Null for non-PROJECT experiences and for projects without detail fields. */
  confidential?: boolean | null;
  /** PROJECT only — the challenge or problem addressed. */
  challenge?: string | null;
  /** PROJECT only — the contribution made to the project. */
  contribution?: string | null;
  /** PROJECT only — the employer or client name on the project. */
  employer?: string | null;
  /** PROJECT only — the outcome or result of the project. */
  result?: string | null;
  /** PROJECT only — the role or position held during the project. */
  role?: string | null;
  /** PROJECT only — the skills used or developed during the project. */
  skills?: string | null;
}

export interface ExperienceCreateRequestV2 {
  /** Caller-supplied external identifier for integration mapping. */
  externalId?: string | null;
  /**
   * Experience category.
   * - WORK: paid roles outside Agileday-tracked projects.
   * - PROJECT: project history (may carry extra detail fields).
   * - EDUCATION: degrees, certificates, schools.
   * - TRAINING: courses, workshops.
   */
  experienceType: ExperienceTypeV2;
  title?: string | null;
  company?: string | null;
  description?: string | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  /** @default true */
  visibleInCv?: boolean;
  /** PROJECT only — ignored for non-PROJECT types. */
  confidential?: boolean | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  challenge?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  contribution?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  employer?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  result?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  role?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  skills?: string | null;
}

/** All fields are optional. Only fields explicitly present in the request body are updated. */
export interface ExperienceUpdateRequestV2 {
  externalId?: string | null;
  /**
   * Experience category.
   * - WORK: paid roles outside Agileday-tracked projects.
   * - PROJECT: project history (may carry extra detail fields).
   * - EDUCATION: degrees, certificates, schools.
   * - TRAINING: courses, workshops.
   */
  experienceType?: ExperienceTypeV2;
  title?: string | null;
  company?: string | null;
  description?: string | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  visibleInCv?: boolean;
  /** PROJECT only — ignored for non-PROJECT types. */
  confidential?: boolean | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  challenge?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  contribution?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  employer?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  result?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  role?: string | null;
  /** PROJECT only — ignored for non-PROJECT types. */
  skills?: string | null;
}

export interface OnboardingResponsibleEmployee {
  /** @format uuid */
  id?: string;
  name?: string;
  avatarFileId?: string | null;
}

export interface EmploymentDetails {
  employeeNumber?: string | null;
  position?: string | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  /** @format date */
  probationEndDate?: string | null;
  onboardingResponsibleEmployee?: OnboardingResponsibleEmployee | null;
  benefits?: string | null;
  employmentType?: string | null;
  /** Work allocation percentage */
  workAllocationPercent?: number | null;
  /** Work allocation hours per week */
  workAllocationHoursPerWeek?: number | null;
  /** Work allocation hours per day */
  workAllocationHoursPerDay?: number | null;
  costCenter?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface EmploymentDetailsUpdateRequest {
  employeeNumber?: string | null;
  position?: string | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  /** @format date */
  probationEndDate?: string | null;
  /** @format uuid */
  onboardingResponsibleEmployeeId?: string | null;
  benefits?: string | null;
  employmentType?: string | null;
  /** Work allocation percentage */
  workAllocationPercent?: number | null;
  /** Work allocation hours per week */
  workAllocationHoursPerWeek?: number | null;
  /** Work allocation hours per day */
  workAllocationHoursPerDay?: number | null;
  costCenter?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface Employment {
  /** @format uuid */
  id: string;
  /** @format uuid */
  employeeId: string;
  description?: string | null;
  position: string;
  company?: string | null;
  team?: string | null;
  employmentType?: string | null;
  /** Work allocation percentage */
  workAllocationPercent?: number | null;
  /** Work allocation hours per week */
  workAllocationHoursPerWeek?: number | null;
  /** Work allocation hours per day */
  workAllocationHoursPerDay?: number | null;
  /** @format date */
  startDate: string;
  /** @format date */
  endDate: string;
  /** @format date-time */
  updatedAt?: string;
  authorName?: string;
  authorAvatar?: string | null;
}

export interface EmploymentCreateRequest {
  description?: string | null;
  position: string;
  company?: string | null;
  team?: string | null;
  employmentType?: string | null;
  /** Work allocation percentage */
  workAllocationPercent?: number | null;
  /** Work allocation hours per week */
  workAllocationHoursPerWeek?: number | null;
  /** Work allocation hours per day */
  workAllocationHoursPerDay?: number | null;
  /** @format date */
  startDate: string;
  /** @format date */
  endDate: string;
  /** @format uuid */
  authorId: string;
}

export type EmploymentUpdateRequest = EmploymentCreateRequest;

export interface EventV2Response {
  id?: string;
  operation?: string;
  createdAt?: string;
  typename?: string;
  schema?: string;
  trigger?: string;
  employeeId?: string;
  changes?: Record<
    string,
    {
      new?: string | null;
      old?: string | null;
      changed?: boolean | null;
      valueRedacted?: boolean | null;
    }
  >;
}

export interface ExperienceResponse {
  /** @format uuid */
  id: string;
  externalId?: string | null;
  experienceType: string;
  /** @format uuid */
  employeeId: string;
  description?: string | null;
  /** The title, name, or designation of the experience */
  title?: string | null;
  company?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  visibleInCv: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HistoryProjectResponse {
  /** @format uuid */
  id: string;
  externalId?: string | null;
  experienceType: string;
  /** @format uuid */
  employeeId: string;
  description?: string | null;
  /** The title or name of the project */
  title?: string | null;
  company?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  visibleInCv: boolean;
  createdAt: string;
  updatedAt: string;
  /** Whether this experience is confidential */
  confidential?: boolean | null;
  /** The challenge or problem addressed */
  challenge?: string | null;
  /** The contribution made to the project */
  contribution?: string | null;
  /** The employer or client name */
  employer?: string | null;
  /** The outcome or result of the project */
  result?: string | null;
  /** Skills used or developed during the project */
  skills?: string | null;
  /** The role or position in the project */
  role?: string | null;
}

export interface TrainingCreateRequest {
  /** The external ID of the training */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId: string;
  /** Description of the training */
  description: string;
  /** Title or name of the training program */
  title?: string;
  /** Company or organization providing the training */
  company?: string;
  /** Start date of the training */
  startDate?: string;
  /** End date of the training */
  endDate?: string;
  /**
   * Whether this training should be visible in CV
   * @default true
   */
  visibleInCv?: boolean;
}

export interface EducationCreateRequest {
  /** The external ID of the education */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId: string;
  /** Description of the education */
  description: string;
  /** Degree, qualification, or name of the education program */
  title?: string;
  /** Educational institution */
  company?: string;
  /** Start date of the education */
  startDate?: string;
  /** End date of the education */
  endDate?: string;
  /**
   * Whether this education should be visible in CV
   * @default true
   */
  visibleInCv?: boolean;
}

export interface HistoryProjectCreateRequest {
  /** The external ID of the history project */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId: string;
  /** Description of the history project */
  description: string;
  /** Title or name of the project */
  title?: string;
  /** Company or client for the history project */
  company?: string;
  /** Start date of the history project */
  startDate?: string;
  /** End date of the history project */
  endDate?: string;
  /**
   * Whether this history project should be visible in CV
   * @default true
   */
  visibleInCv?: boolean;
  /** Whether this experience is confidential */
  confidential?: boolean;
  /** The challenge or problem addressed */
  challenge?: string;
  /** The contribution made to the project */
  contribution?: string;
  /** The employer or client name */
  employer?: string;
  /** The outcome or result of the project */
  result?: string;
  /** Skills used or developed during the project */
  skills?: string;
  /** The role or position in the project */
  role?: string;
}

export interface WorkExperienceCreateRequest {
  /** The external ID of the work experience */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId: string;
  /** Description of the work experience */
  description: string;
  /** Job title or position name */
  title?: string;
  /** Company or employer */
  company?: string;
  /** Start date of the work experience */
  startDate?: string;
  /** End date of the work experience */
  endDate?: string;
  /**
   * Whether this work experience should be visible in CV
   * @default true
   */
  visibleInCv?: boolean;
}

export interface TrainingUpdateRequest {
  /** The external ID of the training */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId?: string;
  /** Description of the training */
  description?: string;
  /** Title or name of the training program */
  title?: string;
  /** Company or organization providing the training */
  company?: string;
  /** Start date of the training */
  startDate?: string;
  /** End date of the training */
  endDate?: string;
  /** Whether this training should be visible in CV */
  visibleInCv?: boolean;
}

export interface EducationUpdateRequest {
  /** The external ID of the education */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId?: string;
  /** Description of the education */
  description?: string;
  /** Degree, qualification, or name of the education program */
  title?: string;
  /** Educational institution */
  company?: string;
  /** Start date of the education */
  startDate?: string;
  /** End date of the education */
  endDate?: string;
  /** Whether this education should be visible in CV */
  visibleInCv?: boolean;
}

export interface HistoryProjectUpdateRequest {
  /** The external ID of the history project */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId?: string;
  /** Description of the history project */
  description?: string;
  /** Title or name of the project */
  title?: string;
  /** Company or client for the history project */
  company?: string;
  /** Start date of the history project */
  startDate?: string;
  /** End date of the history project */
  endDate?: string;
  /** Whether this history project should be visible in CV */
  visibleInCv?: boolean;
  /** Whether this experience is confidential */
  confidential?: boolean;
  /** The challenge or problem addressed */
  challenge?: string;
  /** The contribution made to the project */
  contribution?: string;
  /** The employer or client name */
  employer?: string;
  /** The outcome or result of the project */
  result?: string;
  /** Skills used or developed during the project */
  skills?: string;
  /** The role or position in the project */
  role?: string;
}

export interface WorkExperienceUpdateRequest {
  /** The external ID of the work experience */
  externalId?: string;
  /**
   * The ID of the employee
   * @format uuid
   */
  employeeId?: string;
  /** Description of the work experience */
  description?: string;
  /** Job title or position name */
  title?: string;
  /** Company or employer */
  company?: string;
  /** Start date of the work experience */
  startDate?: string;
  /** End date of the work experience */
  endDate?: string;
  /** Whether this work experience should be visible in CV */
  visibleInCv?: boolean;
}

/** Monthly financial breakdown per calendar month. Totals combine actual (realized) amounts with projected backlog and sales, counting all allocations regardless of probability. revenue = realizedRevenue + backlogRevenue + salesRevenue (same pattern for cost and hours). */
export interface MonthlyFinancialsMonth {
  /**
   * First day of the month
   * @format date
   */
  month?: string;
  /** ISO 4217 currency code */
  currencyCode?: string | null;
  /** Total revenue (realized + backlog + sales) */
  revenue: number;
  /** Revenue from actual reported hours. */
  realizedRevenue: number;
  /** Projected revenue from confirmed project allocations (backlog). */
  backlogRevenue: number;
  /** Projected revenue from sales pipeline allocations. */
  salesRevenue: number;
  /** Total cost (realized + backlog + sales). */
  cost: number;
  /** Cost from actual reported hours. */
  realizedCost: number;
  /** Projected cost from confirmed project allocations (backlog). */
  backlogCost: number;
  /** Projected cost from sales pipeline allocations. */
  salesCost: number;
  /** revenue - cost */
  margin: number;
  /** margin / revenue * 100; null when revenue is zero */
  marginPercentage?: number | null;
  /** Total hours (realized + backlog + sales) */
  hours: number;
  /** Actual reported hours. */
  realizedHours: number;
  /** Total planned allocation hours for the month. Not included in the hours total (which equals realizedHours + backlog hours + sales hours); provided separately for capacity planning alongside realized hours. */
  allocatedHours: number;
  /** revenue / hours; null when hours is zero */
  averageHourlyRate?: number | null;
}

export interface FinanceForecastNumbers {
  /** @format uuid */
  projectlikeId?: string;
  targetRevenue?: number;
  targetHours?: number;
  targetCosts?: number;
  targetMargin?: number;
  targetMarginPercentage?: number;
  targetAverageHourlyRate?: number;
  forecastRevenue?: number;
  forecastHours?: number;
  forecastCosts?: number;
  forecastMargin?: number;
  forecastMarginPercentage?: number;
  forecastAverageHourlyRate?: number;
  totalRevenue?: number;
  totalHours?: number;
  totalCosts?: number;
  totalMargin?: number;
  totalMarginPercentage?: number;
  totalAverageHourlyRate?: number;
  salesRevenue?: number;
  /** Total target revenue (deal size) */
  dealSize?: number | null;
  /** Format ISO 4217 */
  currencyCode?: string;
}

export interface PriceWithCurrency {
  /**
   * The unique identifier of the price
   * @format uuid
   */
  id?: string;
  /** The price of the task */
  price?: number;
  /**
   * The start date of the price
   * @format date
   */
  startDate?: string;
  /** Format ISO 4217 */
  currencyCode?: string;
}

export interface CreatePrice {
  /** The price of the task */
  price?: number;
  /**
   * The start date of the price
   * @format date
   */
  startDate?: string;
  /** Format ISO 4217 */
  currencyCode?: string;
}

export interface FinancialTargetCreateRequest {
  /** Name of the financial target, unique per project */
  name: string;
  /** Target revenue in project currency */
  revenue?: number | null;
  /** Target hours */
  hours?: number | null;
  /** Target margin percentage (0-100) */
  marginPercentage?: number | null;
  /** Additional notes about this target */
  notes?: string | null;
  /** Commercial model for this target */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * Date this target is set for. Defaults to today if omitted.
   * @format date
   */
  targetDate?: string;
}

/**
 * Partial update. Omitted fields are unchanged.
 * Explicit null clears a nullable field.
 */
export interface FinancialTargetPatchRequest {
  /** Name of the financial target */
  name?: string;
  /** Target revenue in project currency */
  revenue?: number | null;
  /** Target hours */
  hours?: number | null;
  /** Target margin percentage (0-100) */
  marginPercentage?: number | null;
  /** Additional notes */
  notes?: string | null;
  /** Commercial model for this target */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * Date this target is set for
   * @format date
   */
  targetDate?: string;
}

export interface FinancialTargetResponse {
  /** @format uuid */
  id: string;
  /** @format uuid */
  projectlikeId: string;
  name: string;
  revenue?: number | null;
  hours?: number | null;
  marginPercentage?: number | null;
  notes?: string | null;
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /** @format date */
  targetDate: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface FlexBalance {
  /**
   * Flex balance adjustment ID
   * @format uuid
   */
  id: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /**
   * Date for the flex balance adjustment in YYYY-MM-DD format
   * @format date
   */
  date: string;
  /** Adjustment amount in minutes (positive or negative) */
  minutes: number;
  /** Description for the adjustment */
  description?: string;
  /** Status of the flex balance adjustment */
  status: "NEW" | "SAVED" | "SUBMITTED" | "CHANGE_REQUESTED" | "APPROVED";
  /**
   * Creation timestamp
   * @format date-time
   */
  createdAt?: string;
  /**
   * Last update timestamp
   * @format date-time
   */
  updatedAt?: string;
}

export interface FlexBalancePostRequest {
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /**
   * Date for the flex balance adjustment in YYYY-MM-DD format
   * @format date
   */
  date: string;
  /** Adjustment amount in minutes (positive or negative) */
  minutes: number;
  /** Description for the adjustment */
  description?: string;
  /**
   * Status of the flex balance adjustment
   * @default "SUBMITTED"
   */
  status?: "SAVED" | "SUBMITTED" | "CHANGE_REQUESTED" | "APPROVED";
}

export interface FlexBalancePatchRequest {
  /**
   * Date for the flex balance adjustment in YYYY-MM-DD format
   * @format date
   */
  date: string;
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /** Adjustment amount in minutes (positive or negative) */
  minutes?: number;
  /** Description for the adjustment */
  description?: string;
  /** Status of the flex balance adjustment */
  status?: "NEW" | "SAVED" | "SUBMITTED" | "CHANGED" | "APPROVED";
}

export type FlexBalanceTotal = FlexSummary;

export interface FlexTotalWithEmployee {
  /**
   * Employee ID
   * @format uuid
   */
  employeeId: string;
  /** Employee first name */
  firstName: string;
  /** Employee last name */
  lastName?: string;
  /**
   * Avatar file ID
   * @format uuid
   */
  avatarFileId?: string;
  /** Whether flex hours are enabled for this employee */
  useFlexHours?: boolean;
  /** Flex balance until today in minutes */
  flexUntilToday: number;
  /** Flex balance until start of week in minutes */
  flexUntilStartOfWeek?: number;
  /**
   * First working day
   * @format date
   */
  firstWorkingDay?: string;
  /**
   * Expected working hours for the month
   * @format float
   */
  expectedWorkingHoursInMonth?: number;
  /**
   * Expected working hours for the week
   * @format float
   */
  expectedWorkingHoursInWeek?: number;
  /** Unsubmitted minutes in total */
  unsubmittedMinutes?: number;
  /** Unsubmitted minutes this month */
  unsubmittedMinutesThisMonth?: number;
  /** Minutes in a working day */
  minutesInWorkingDay?: number;
}

export interface DeleteMany {
  /** List of deleted flex adjustment IDs */
  deletedIds?: string[];
}

export interface GetHrNotesResponse {
  notes: HrNote[];
}

export interface HrNote {
  /** @format uuid */
  id: string;
  title: string;
  content: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  authorName: string;
  authorAvatar: string | null;
}

export interface HrNoteCreateRequest {
  title: string;
  content: string;
}

export interface HrNoteUpdateRequest {
  title?: string;
  content?: string;
}

export interface HrNotesErrorResponse {
  message: string;
}

export interface EmployeeAdminInformation {
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface HRCustomField {
  /** @format uuid */
  id: string;
  name: string;
  description?: string | null;
  fieldType:
    | "short-text"
    | "long-text"
    | "number"
    | "date"
    | "boolean"
    | "single-select"
    | "multi-select";
  category:
    | "personal-data.basic-details"
    | "personal-data.address"
    | "personal-data.emergency-contact"
    | "personal-data.medical-information"
    | "personal-data.other-information"
    | "employment-and-salary.employment-details"
    | "admin.other-information";
  options: string[];
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface HRCustomFieldCreate {
  name: string;
  description?: string | null;
  fieldType:
    | "short-text"
    | "long-text"
    | "number"
    | "date"
    | "boolean"
    | "single-select"
    | "multi-select";
  category:
    | "personal-data.basic-details"
    | "personal-data.address"
    | "personal-data.emergency-contact"
    | "personal-data.medical-information"
    | "personal-data.other-information"
    | "employment-and-salary.employment-details"
    | "admin.other-information";
  options?: string[];
}

export interface HRCustomFieldUpdate {
  name: string;
  description?: string | null;
  fieldType:
    | "short-text"
    | "long-text"
    | "number"
    | "date"
    | "boolean"
    | "single-select"
    | "multi-select";
  category:
    | "personal-data.basic-details"
    | "personal-data.address"
    | "personal-data.emergency-contact"
    | "personal-data.medical-information"
    | "personal-data.other-information"
    | "employment-and-salary.employment-details"
    | "admin.other-information";
  options?: string[];
}

export interface GetHrDocumentsResponse {
  documents: HrDocument[];
}

export interface HrDocument {
  /** @format uuid */
  id: string;
  title: string;
  description: string;
  /** @format uuid */
  fileId: string;
  fileName: string;
  fileSize: number;
  uploaderName: string;
  uploaderAvatar: string | null;
  /** @format date-time */
  uploadDate: string;
}

export interface HrDocumentUploadRequest {
  title: string;
  description: string;
  /** @format binary */
  document: File;
}

export interface HrDocumentUpdateRequest {
  title?: string | null;
  description?: string | null;
  /** @format binary */
  document?: File | null;
}

export interface HrDocumentUploadResponse {
  hrDocumentId: string;
}

export interface HrDocumentsErrorResponse {
  message: string;
}

export interface InvestmentBase {
  /**
   * The ID of the project or opportunity
   * @format uuid
   */
  projectlikeId: string;
  /**
   * The ID of the employee who approved the investment
   * @format uuid
   */
  approvedById: string;
  /** A descriptive title for the investment */
  title: string;
  /**
   * The cost rate in project currency
   * @min 0
   */
  hourlyRate: number;
  /**
   * The number of hours this investment represents
   * @min 0
   */
  hours: number;
  /**
   * When the investment was or will be made
   * @format date
   */
  date: string;
  /** Optional detailed information about the investment */
  description?: string;
}

export type InvestmentRequest = InvestmentBase;

export type InvestmentResponse = InvestmentBase & {
  /**
   * The unique identifier of the investment
   * @format uuid
   */
  id: string;
  /**
   * Timestamp of creation
   * @format date-time
   */
  createdAt: string;
  /**
   * Timestamp of last update
   * @format date-time
   */
  updatedAt: string;
};

export interface LabelRequestBase {
  /**
   * Display name of the label
   * @minLength 1
   * @maxLength 255
   */
  name?: string;
  /**
   * Optional description of the label
   * @maxLength 1000
   */
  description?: string | null;
  /**
   * Optional category for grouping labels
   * @maxLength 255
   */
  category?: string | null;
  /** Color of the label for UI display */
  color?: LabelColor;
  /** Type of label - global labels are visible to all users, staffing labels are visible only to admin-level roles */
  labelType?: LabelType;
}

export type CreateLabelRequest = LabelRequestBase & object;

export type UpdateLabelRequest = LabelRequestBase & {
  /**
   * Unique identifier of the label to update
   * @format uuid
   */
  id: string;
};

/** Represents a managerial position with all its properties. */
export interface ManagerialPositionResponse {
  /**
   * Unique identifier of the managerial position.
   * @format uuid
   * @example "a1b2c3d4-e5f6-7890-abcd-ef1234567890"
   */
  id: string;
  /**
   * Display name of the managerial position (e.g. "Team Lead", "Project Manager").
   * @example "Team Lead"
   */
  name: string;
  /**
   * List of organizational entity types this position can be assigned to.
   * A position can target multiple entity types simultaneously.
   * @example ["team","businessUnit"]
   */
  targetType: ManagerialPositionOfEnum[];
  /**
   * When true, only one person can hold this position per target entity.
   * For example, a unique "Team Lead" position means each team can have at most one Team Lead.
   * @example true
   */
  unique: boolean;
  /**
   * Timestamp when the position was created (ISO 8601).
   * @format date-time
   * @example "2025-01-15T10:30:00Z"
   */
  createdAt: string;
  /**
   * Timestamp when the position was last updated (ISO 8601).
   * @format date-time
   * @example "2025-03-10T14:22:00Z"
   */
  updatedAt: string;
}

/** Request body for creating a new managerial position. */
export interface ManagerialPositionCreateRequest {
  /**
   * Display name for the new managerial position.
   * @example "Team Lead"
   */
  name: string;
  /**
   * List of organizational entity types this position can target.
   * @example ["team"]
   */
  targetType: ManagerialPositionOfEnum[];
  /**
   * Whether only one person can hold this position per target entity.
   * Defaults to false if not specified.
   * @default false
   * @example true
   */
  unique?: boolean;
}

/**
 * Request body for updating a managerial position.
 * All fields are optional; only provided fields will be updated.
 */
export interface ManagerialPositionUpdateRequest {
  /**
   * New display name for the managerial position.
   * @example "Senior Team Lead"
   */
  name?: string;
  /**
   * Updated list of organizational entity types this position can target. Replaces the existing list entirely.
   * @example ["team","businessUnit"]
   */
  targetType?: ManagerialPositionOfEnum[];
  /**
   * Updated uniqueness constraint for the position.
   * @example true
   */
  unique?: boolean;
}

export interface OAuthClient {
  /** Unique identifier for the client */
  client_id: string;
  /** Human-readable name for the client */
  client_name: string;
  /** Optional description of the client */
  client_description?: string | null;
  /** List of allowed redirect URIs */
  redirect_uris: string[];
  /** Minimum role required to authenticate with this client */
  minimum_access_role:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** Maximum role tokens can have (for scoping down permissions) */
  maximum_access_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin"
    | null;
  /** List of allowed MCP tool names (null = all tools allowed) */
  allowed_tools?: string[] | null;
  /** How long access tokens are valid in seconds (default 3600 = 1 hour) */
  access_token_validity_seconds?: number;
  /** How long refresh tokens are valid in seconds (default 2592000 = 30 days) */
  refresh_token_validity_seconds?: number;
  /** How the client authenticates at the token endpoint. "none" for public clients using PKCE only. */
  token_endpoint_auth_method?:
    | "none"
    | "client_secret_basic"
    | "client_secret_post";
  /** Whether MCP access is enabled for this client */
  mcp_enabled: boolean;
  /** Whether the client is active */
  is_active: boolean;
  /** Whether the client was created via dynamic client registration (RFC 7591) */
  is_dynamic: boolean;
  /**
   * When the client was created
   * @format date-time
   */
  created_at: string;
  /**
   * When the client was last updated
   * @format date-time
   */
  updated_at: string;
}

export type OAuthClientWithSecret = OAuthClient & {
  /** The client secret (only shown once after creation) */
  client_secret: string;
};

export interface OAuthClientCreateRequest {
  /**
   * Optional custom client ID. If not provided, a random ID is generated. May only contain letters, numbers, hyphens, underscores, and dots.
   * @minLength 2
   * @maxLength 128
   * @pattern ^[a-zA-Z0-9._-]+$
   */
  client_id?: string;
  /**
   * Human-readable name for the client
   * @minLength 1
   * @maxLength 200
   */
  client_name: string;
  /**
   * Optional description of the client
   * @maxLength 1000
   */
  client_description?: string;
  /** List of allowed redirect URIs for this client */
  redirect_uris?: string[];
  /**
   * Minimum role required to authenticate with this client
   * @default "employee"
   */
  minimum_access_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** Maximum role tokens can have (for scoping down permissions) */
  maximum_access_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** List of allowed MCP tool names (empty = all tools allowed) */
  allowed_tools?: string[];
  /**
   * How long access tokens are valid in seconds (default 600 = 10 minutes, max 3600 = 1 hour)
   * @min 1
   * @max 3600
   */
  access_token_validity_seconds?: number;
  /**
   * How long refresh tokens are valid in seconds (default 28800 = 8 hours, max 31536000 = 1 year)
   * @min 1
   * @max 31536000
   */
  refresh_token_validity_seconds?: number;
  /**
   * How the client authenticates at the token endpoint. "none" for public clients using PKCE only.
   * @default "client_secret_basic"
   */
  token_endpoint_auth_method?:
    | "none"
    | "client_secret_basic"
    | "client_secret_post";
  /** Whether MCP access is enabled for this client (default true) */
  mcp_enabled?: boolean;
}

export interface OAuthClientUpdateRequest {
  /**
   * Human-readable name for the client
   * @minLength 1
   * @maxLength 200
   */
  client_name?: string;
  /**
   * Optional description of the client
   * @maxLength 1000
   */
  client_description?: string;
  /** List of allowed redirect URIs for this client */
  redirect_uris?: string[];
  /** Minimum role required to authenticate with this client */
  minimum_access_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** Maximum role tokens can have (for scoping down permissions) */
  maximum_access_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** List of allowed / tool names (empty = all tools allowed) */
  allowed_tools?: string[];
  /**
   * How long access tokens are valid in seconds (default 600 = 10 minutes, max 3600 = 1 hour)
   * @min 1
   * @max 3600
   */
  access_token_validity_seconds?: number;
  /**
   * How long refresh tokens are valid in seconds (default 28800 = 8 hours, max 31536000 = 1 year)
   * @min 1
   * @max 31536000
   */
  refresh_token_validity_seconds?: number;
  /** How the client authenticates at the token endpoint. "none" for public clients using PKCE only. */
  token_endpoint_auth_method?:
    | "none"
    | "client_secret_basic"
    | "client_secret_post";
  /** Whether MCP access is enabled for this client */
  mcp_enabled?: boolean;
  /** Whether the client is active */
  is_active?: boolean;
}

export interface OAuthClientSecretResponse {
  /** The client ID */
  client_id: string;
  /** The new client secret */
  client_secret: string;
  /** Information message */
  message: string;
}

export interface OAuthSettings {
  /** Master switch to enable/disable OAuth for the tenant */
  oauth_enabled: boolean;
  /** Whether dynamic client registration (RFC 7591) is allowed */
  dynamic_clients_enabled: boolean;
  /** MCP tools available to dynamically registered clients (null = all tools) */
  dynamic_client_allowed_tools?: string[] | null;
  /** Minimum role required to authenticate with dynamic clients */
  dynamic_client_minimum_role:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** Maximum role tokens can have for dynamic clients (null = user actual role) */
  dynamic_client_maximum_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin"
    | null;
  /** Access token validity for dynamic clients in seconds (default 600 = 10 minutes) */
  dynamic_client_access_token_validity_seconds: number;
  /** Refresh token validity for dynamic clients in seconds (default 28800 = 8 hours) */
  dynamic_client_refresh_token_validity_seconds: number;
  /** Whether dynamically registered clients have MCP access enabled by default */
  dynamic_client_mcp_enabled?: boolean;
  /** Maximum session duration from initial auth in seconds (null = no limit) */
  dynamic_client_max_session_duration_seconds?: number | null;
}

export interface OAuthSettingsUpdateRequest {
  /** Master switch to enable/disable OAuth for the tenant */
  oauth_enabled?: boolean;
  /** Whether dynamic client registration (RFC 7591) is allowed */
  dynamic_clients_enabled?: boolean;
  /** MCP tools available to dynamically registered clients (null = all tools) */
  dynamic_client_allowed_tools?: string[] | null;
  /** Minimum role required to authenticate with dynamic clients */
  dynamic_client_minimum_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin";
  /** Maximum role tokens can have for dynamic clients (null = user actual role) */
  dynamic_client_maximum_role?:
    | "employee"
    | "hr_admin"
    | "administrator"
    | "agileday_admin"
    | null;
  /** Access token validity for dynamic clients in seconds */
  dynamic_client_access_token_validity_seconds?: number;
  /** Refresh token validity for dynamic clients in seconds */
  dynamic_client_refresh_token_validity_seconds?: number;
  /** Whether dynamically registered clients have MCP access enabled by default */
  dynamic_client_mcp_enabled?: boolean;
  /** Maximum session duration from initial auth in seconds (null = no limit) */
  dynamic_client_max_session_duration_seconds?: number | null;
}

export interface OpeningResponse {
  /** @format uuid */
  id?: string;
  description?: string;
  /**
   * This field is deprecated and will be removed in the next version. Use the subcontractorVisibility field instead.
   * @deprecated
   */
  openToSubcontractors?: boolean;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  billable?: boolean;
  probability?: number;
  language?: string;
  workType?: string;
  startDate?: string;
  endDate?: string;
  /** @format uuid */
  roleId?: string;
  /** @format uuid */
  projectlikeId?: string;
  createdAt?: string;
  updatedAt?: string;
  projectlikeName?: string;
  /** The type of the parent projectlike (INTERNAL, EXTERNAL, OPPORTUNITY, ABSENCE, IDLE). May be null if user doesn't have permission to view the projectlike details. */
  projectlikeType?:
    | "INTERNAL"
    | "EXTERNAL"
    | "OPPORTUNITY"
    | "ABSENCE"
    | "IDLE"
    | null;
  roleName?: string;
  /**
   * The external ID of the opening (e.g., from an external system or integration)
   * @example "EXT-12345"
   */
  externalId?: string;
  /**
   * The external product ID of the opening (e.g., product or service ID from an external system)
   * @example "PROD-67890"
   */
  externalProductId?: string;
  /** The status of the opening (if staffing feature is enabled) */
  status?: string;
  /**
   * The allocation mode determines how allocations are interpreted for this opening:
   *
   * - **allocation**: Percentage-based allocation (0-100%). The `allocation` field in each
   *   allocation record represents a percentage of working hours.
   * - **hours**: Hour-based allocation. The `hours` field in each allocation record
   *   represents actual hours for the period.
   * - **workdays**: Workday-based allocation.
   *
   * When creating or updating allocations via the V2 API:
   * - Use `allocationValue` when mode is "allocation"
   * - Use `hoursValue` when mode is "hours"
   * @example "allocation"
   */
  allocationMode?: "allocation" | "hours" | "workdays";
  /**
   * List of allocation records for this opening. Each record defines an allocation value
   * starting from a specific date. The allocation applies from `startDate` until the
   * next allocation's `startDate`.
   *
   * To represent a complete allocation period:
   * 1. Create an allocation with the desired value at the start date
   * 2. Create an allocation with value 0 at the day after the end date
   *
   * Example for a 100% allocation from 2025-04-09 to 2025-04-09:
   * ```json
   * [
   *   { "startDate": "2025-04-09", "allocation": 100 },
   *   { "startDate": "2025-04-10", "allocation": 0 }
   * ]
   * ```
   *
   * Example for 8 hours allocation from 2025-04-09 to 2025-04-09 (hours mode):
   * ```json
   * [
   *   { "startDate": "2025-04-09", "hours": 8 },
   *   { "startDate": "2025-04-10", "hours": 0 }
   * ]
   * ```
   */
  allocations?: Allocation[];
  interested?: EmployeeConnection[];
  labels?: LabeledAsConnection[];
  speculatees?: EmployeeWithRatesConnection[];
  contractees?: EmployeeConnection[];
  skills?: RequirementSkillConnection[];
  duration?: {
    startDate?: string;
    endDate?: string;
  };
  openingPrices?: PriceWithCurrency[];
  openingVisibleForCompanies?: CompanyCommon[];
  /** The seniority of the opening */
  seniority?: {
    /** The ID of the seniority */
    id?: string;
    /** The name of the seniority */
    name?: string;
  };
  /** The region of the opening */
  region?: {
    /** The ID of the region */
    id?: string;
    /** The name of the region */
    name?: string;
  };
  /** The staffing manager assigned to this opening */
  staffingManager?: EmployeeConnection | null;
  /** The staffing team members assigned to this opening */
  staffingTeam?: EmployeeConnection[];
  /** The commercial model for the opening. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
}

/** @example [{"relationship":"skill","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"projectlike","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"seniority","id":"789e4567-e89b-12d3-a456-426614174002","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"region","id":"abcde4567-e89b-12d3-a456-426614174003","idField":"id","overwrite":true,"ignoreMissing":true}] */
export interface OpeningRelationshipUpsertData {
  /** The ID of the related node */
  id?: string;
  /** The IDs of the related nodes */
  ids?: string[];
  /** The field in the related node to use as the ID */
  idField?: string;
  /** Whether to overwrite existing relationships */
  overwrite?: boolean;
  /** Whether to ignore missing relationships */
  ignoreMissing?: boolean;
  /** Proficiency levels (0.0–5.0) for each skill in the ids array. Only used when relationship is "skill". Must have the same length as ids. */
  proficiencies?: number[];
  /** The type of relationship to create */
  relationship?:
    | "role"
    | "projectlike"
    | "contractee"
    | "speculatee"
    | "label"
    | "skill"
    | "seniority"
    | "region";
}

export interface OpeningCreateRequest {
  description?: string;
  /**
   * This field is deprecated and will be removed in the next version. Use the subcontractorVisibility field instead.
   * @deprecated
   */
  openToSubcontractors?: boolean;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  billable?: boolean;
  probability?: number;
  language?: string;
  workType?: string;
  startDate?: string;
  endDate?: string;
  /**
   * The external ID of the opening (e.g., from an external system or integration)
   * @example "EXT-12345"
   */
  externalId?: string;
  /**
   * The external product ID of the opening (e.g., product or service ID from an external system)
   * @example "PROD-67890"
   */
  externalProductId?: string;
  openingVisibleForCompanies?: string[];
  /**
   * The allocation mode for this opening. Determines how allocation values are interpreted:
   *
   * - **allocation** (default): Percentage-based. Use `allocationValue` in V2 API (0-100%)
   * - **hours**: Hour-based. Use `hoursValue` in V2 API (actual hours)
   * - **workdays**: Workday-based allocation
   * @default "allocation"
   * @example "allocation"
   */
  allocationMode?: "allocation" | "hours" | "workdays";
  /** The commercial model for the opening. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  relationships?: OpeningRelationshipUpsertData[];
}

export interface OpeningUpdateRequest {
  /** @format uuid */
  id?: string;
  description?: string;
  /**
   * This field is deprecated and will be removed in the next version. Use the subcontractorVisibility field instead.
   * @deprecated
   */
  openToSubcontractors?: boolean;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  billable?: boolean;
  probability?: number;
  language?: string;
  workType?: string;
  startDate?: string;
  endDate?: string;
  /**
   * The external ID of the opening (e.g., from an external system or integration). Set to null to clear.
   * @example "EXT-12345"
   */
  externalId?: string;
  /**
   * The external product ID of the opening (e.g., product or service ID from an external system). Set to null to clear.
   * @example "PROD-67890"
   */
  externalProductId?: string;
  /**
   * The allocation mode for this opening. Determines how allocation values are interpreted:
   *
   * - **allocation**: Percentage-based. Use `allocationValue` in V2 API (0-100%)
   * - **hours**: Hour-based. Use `hoursValue` in V2 API (actual hours)
   * - **workdays**: Workday-based allocation
   * @example "hours"
   */
  allocationMode?: "allocation" | "hours" | "workdays";
  openingVisibleForCompanies?: string[];
  /** The commercial model for the opening. If null, inherits from project. Set to null to clear and inherit from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  relationships?: OpeningRelationshipUpsertData[];
}

export interface OpeningPriceByCurrency {
  currencyCode: string;
  prices: OpeningPriceInterval[];
}

export interface OpeningPriceInterval {
  /** @format double */
  price: number | null;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  /** Whether this price comes from a price set directly on the opening */
  isOpeningPrice: boolean;
  /** Whether this price comes from a project-specific or selected price list */
  isPriceListPrice: boolean;
  /** Whether this price comes from the global default price list */
  isDefaultPrice: boolean;
}

export interface PutOpeningPricesRequest {
  prices: OpeningPricePoint[];
}

export interface OpeningPricePoint {
  /** @format double */
  price: number;
  /** @format date */
  startDate?: string | null;
}

export interface PriceListItemPriceWithCurrency {
  /** @format uuid */
  id?: string;
  price?: number;
  startDate?: string;
  currencyCode?: string;
}

export interface OpeningResponseV2 {
  /**
   * The current allocation of the opening
   * @format double
   */
  allocation?: number;
  /** The allocation mode of the opening */
  allocationMode?: AllocationModeEnum;
  /**
   * When the opening was lost (null if not lost)
   * @format date-time
   */
  lostAt?: string | null;
  allocations?: Allocation[];
  billable?: boolean;
  candidates?: OpeningCandidateV2[];
  /** The commercial model (billing type) for the opening */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /** The contractee assigned to this opening, including their CV visibility flag. */
  contractee?: ContracteeResponseV2;
  createdAt?: string;
  /** @format uuid */
  customerId?: string;
  customerName?: string;
  /**
   * The deadline of the opening
   * @format date
   * @example "2026-01-31"
   */
  deadline?: string;
  description?: string;
  /** @format date */
  endDate?: string;
  externalId?: string;
  /**
   * The external product ID of the opening
   * @example "PROD-67890"
   */
  externalProductId?: string;
  /**
   * The current hours of the opening
   * @format double
   */
  hours?: number;
  /** @format uuid */
  id?: string;
  interested?: EmployeeConnection[];
  labels?: LabeledAsConnection[];
  language?: string;
  openingPrices?: OpeningPriceWithCurrency[];
  openingVisibleForCompanies?: CompanyCommon[];
  probability?: number;
  /** @format uuid */
  projectlikeId?: string;
  projectlikeName?: string;
  projectlikeOfferings?: ProjectlikeOffering[];
  /** The type of the parent projectlike (INTERNAL, EXTERNAL, OPPORTUNITY, ABSENCE, IDLE). */
  projectlikeType?:
    | "INTERNAL"
    | "EXTERNAL"
    | "OPPORTUNITY"
    | "ABSENCE"
    | "IDLE";
  /** The number of openings on the parent projectlike (team size) */
  projectlikeTeamSize?: number;
  /** The region of the opening */
  region?: {
    /**
     * The ID of the region
     * @format uuid
     */
    id?: string;
    /** The name of the region */
    name?: string;
  };
  /** @format uuid */
  roleId?: string;
  roleName?: string;
  /** The seniority of the opening */
  seniority?: {
    /**
     * The ID of the seniority
     * @format uuid
     */
    id?: string;
    /** The name of the seniority */
    name?: string;
  };
  skills?: RequirementSkillConnection[];
  /** The staffing manager assigned to this opening */
  staffingManager?: EmployeeConnection | null;
  /** The staffing team members assigned to this opening */
  staffingTeam?: EmployeeConnection[];
  /** @format date */
  startDate?: string;
  /** The status of the opening (if staffing feature is enabled) */
  status?: string;
  /** The human-readable description of the opening's status */
  statusDescription?: string;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  updatedAt?: string;
  /** The current workdays of the opening */
  workdays?: number;
  workType?: string;
  /**
   * The target opening this opening is staged to merge into, hydrated inline
   * with its allocations and prices. Only populated on single-opening GETs,
   * not on list responses.
   */
  mergeTarget?: MergeTargetOpening | null;
  _permission?: OpeningPermission;
  /**
   * Employees shortlisted for this opening. Present only when the caller
   * holds the staffing-team permission required to read shortlist data;
   * omitted otherwise. An empty array means "no shortlisted employees";
   * absence of the field means "you cannot see this data."
   */
  shortlisted?: OpeningStaffingEntryV2[];
  /**
   * Employees marked unsuitable for this opening. Present only when the
   * caller holds the staffing-team permission required to read this
   * data; omitted otherwise. Absence vs empty array distinguishes
   * permission-denied from no-data.
   */
  unsuitable?: OpeningStaffingEntryV2[];
}

/**
 * Trimmed projection of an opening exposed only as the target of another opening's
 * merge link. Holds the fields the merge dialog reads — id for FK, role for matching,
 * contractee/candidates for staffing transfer, allocations + prices for extension math.
 */
export interface MergeTargetOpening {
  /** @format uuid */
  id: string;
  /** @format uuid */
  roleId?: string | null;
  roleName?: string | null;
  /** The allocation mode of the opening */
  allocationMode?: AllocationModeEnum;
  allocations?: Allocation[];
  openingPrices?: OpeningPriceWithCurrency[];
  /** The contractee assigned to an opening. */
  contractee?: ContracteeResponseV2 | null;
  candidates?: OpeningCandidateV2[];
}

export interface OpeningCreateRequestV2 {
  /**
   * The ID of the projectlike (project/opportunity) to create the opening on
   * @format uuid
   */
  projectlikeId: string;
  /** The allocation mode of the opening */
  allocationMode?: AllocationModeEnum;
  /** Whether the opening is billable */
  billable?: boolean;
  /** Employees to add as candidates for this opening */
  candidates?: OpeningCandidateInput[];
  /** The commercial model (billing type) for the opening */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /**
   * The ID of the employee to set as contractee
   * @format uuid
   */
  contracteeId?: string;
  /**
   * The deadline of the opening
   * @format date
   * @example "2026-01-31"
   */
  deadline?: string;
  /** The description of the opening */
  description?: string;
  /**
   * The end date of the opening
   * @format date
   */
  endDate?: string;
  /** External identifier for the opening */
  externalId?: string;
  /** The external product ID of the opening */
  externalProductId?: string;
  /** IDs of labels to attach to the opening */
  labelIds?: string[];
  /** The language requirement for the opening */
  language?: string;
  /**
   * Optional. Sets this opening's merge target link at creation. The link is
   * read-only after creation and surfaces only via the embedded mergeTarget
   * object on GET responses — there is no PATCH support and no uuid form on
   * reads. Used by the project-merge pre-stage flow to point a synthesized
   * source opening at an existing target opening.
   * @format uuid
   */
  mergeTargetReservationId?: string;
  /** The probability of the opening */
  probability?: number;
  /**
   * The ID of the region
   * @format uuid
   */
  regionId?: string;
  /**
   * The ID of the role
   * @format uuid
   */
  roleId?: string;
  /**
   * The ID of the seniority level
   * @format uuid
   */
  seniorityId?: string;
  /** Skills required for the opening with optional proficiency levels */
  skills?: OpeningSkillInput[];
  /**
   * The ID of the staffing manager
   * @format uuid
   */
  staffingManagerId?: string;
  /** IDs of employees in the staffing team */
  staffingTeamIds?: string[];
  /**
   * The start date of the opening
   * @format date
   */
  startDate?: string;
  /** The status of the opening. Must match with the opening stage column names as set in staffing settings. */
  status?: string;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  /** IDs of companies that can see this opening (for subcontractor visibility) */
  visibleForCompanyIds?: string[];
  /** The work type of the opening */
  workType?: WorkTypeEnum;
}

/** Request body for updating an opening. All fields are optional - only include fields you want to update. */
export interface OpeningUpdateRequestV2 {
  allocationMode?: AllocationModeEnum | null;
  /** Whether the opening is billable */
  billable?: boolean;
  /** Employees to add as candidates for this opening */
  candidates?: OpeningCandidateInput[];
  /** The commercial model (billing type) for the opening */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * The ID of the employee to set as contractee (replaces existing)
   * @format uuid
   */
  contracteeId?: string | null;
  /**
   * The deadline of the opening
   * @format date
   * @example "2026-01-31"
   */
  deadline?: string | null;
  /** The description of the opening */
  description?: string | null;
  /**
   * The end date of the opening
   * @format date
   */
  endDate?: string;
  /** External identifier for the opening */
  externalId?: string | null;
  /** The external product ID of the opening */
  externalProductId?: string | null;
  /** IDs of labels to attach to the opening (replaces existing) */
  labelIds?: string[];
  /** The language requirement for the opening */
  language?: string | null;
  /** The probability of the opening */
  probability?: number | null;
  /**
   * The ID of the region
   * @format uuid
   */
  regionId?: string | null;
  /**
   * The ID of the role
   * @format uuid
   */
  roleId?: string | null;
  /**
   * The ID of the seniority level
   * @format uuid
   */
  seniorityId?: string | null;
  /** Skills required for the opening with optional proficiency levels (replaces existing) */
  skills?: OpeningSkillInput[];
  /**
   * The ID of the staffing manager
   * @format uuid
   */
  staffingManagerId?: string | null;
  /** IDs of employees in the staffing team (replaces existing) */
  staffingTeamIds?: string[];
  /**
   * The start date of the opening
   * @format date
   */
  startDate?: string;
  /** The status of the opening */
  status?: string | null;
  /** These only apply to partner companies and subcontractors. Difference Between visibility options HIDDEN: The opening is hidden from partner companies and subcontractors. ALL: The opening is visible to all companies and subcontractors. PARTNER: The opening is visible to all partner companies. SELECTED_PARTNER: The opening is visible to selected partner companies. Look reservationVisibleCompanies. SUBCONTRACTOR: The opening is visible to all subcontractors which are not in partner companies. */
  subcontractorVisibility?: SubcontractorVisibility;
  /** IDs of companies that can see this opening (replaces existing) */
  visibleForCompanyIds?: string[];
  workType?: WorkTypeEnum | null;
}

export interface OpeningCandidateInput {
  /**
   * The ID of the employee
   * @format uuid
   */
  id: string;
  /** The status of the candidate (e.g., CANDIDATE, CONFIRMED) */
  status?: string;
  /** The buy rate for this candidate */
  buyRate?: number;
  /** The sell rate for this candidate */
  sellRate?: number;
}

export interface OpeningSkillInput {
  /**
   * The ID of the skill
   * @format uuid
   */
  id: string;
  /**
   * The proficiency level for this skill (0-5)
   * @min 0
   * @max 5
   */
  proficiency?: number | null;
}

export interface CandidateResponseV2 {
  /**
   * The ID of the employee
   * @format uuid
   */
  id?: string;
  email?: string;
  name?: string;
  /**
   * File ID for the employee's avatar image
   * @format uuid
   */
  avatarFileId?: string;
  /** The candidate stage of the candidate */
  stage?: string;
  /** The human-readable description of the candidate's stage */
  stageDescription?: string;
  /** The buy rate for this candidate */
  buyRate?: number;
  /** The sell rate for this candidate */
  sellRate?: number;
  /**
   * Internal freetext note about this candidate
   * @maxLength 1000
   */
  note?: string;
}

export interface CandidateCreateRequestV2 {
  /**
   * The ID of the employee to add as candidate
   * @format uuid
   */
  employeeId: string;
  /** The candidate status of the candidate */
  status?: string;
  /** The buy rate for this candidate */
  buyRate?: number;
  /** The sell rate for this candidate */
  sellRate?: number;
}

export interface ReservationShortlistedEntryV2 {
  /** @format uuid */
  id: string;
  /** @format uuid */
  reservationId: string;
  /** @format uuid */
  employeeId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface ReservationShortlistedCreateRequestV2 {
  /**
   * The ID of the employee to shortlist
   * @format uuid
   */
  employeeId: string;
}

export interface ReservationUnsuitableEntryV2 {
  /** @format uuid */
  id: string;
  /** @format uuid */
  reservationId: string;
  /** @format uuid */
  employeeId: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface ReservationUnsuitableCreateRequestV2 {
  /**
   * The ID of the employee to mark unsuitable
   * @format uuid
   */
  employeeId: string;
}

/**
 * Employee tied to an opening through one of the staffing relations
 * (candidate, shortlisted, or unsuitable). The base shape carries
 * identity, timestamps and — when the caller has the appropriate
 * opening scope — internal rate and note fields. Rate/note fields
 * are OMITTED (not null) when the scope gate denies them.
 */
export interface OpeningStaffingEntryV2 {
  /**
   * Employee id.
   * @format uuid
   */
  id: string;
  name: string;
  email: string;
  /** @format uuid */
  avatarFileId?: string | null;
  /**
   * Internal staffing note about this employee on this opening. Returned only when the caller has `opening:full_read` on the opening or is the subject employee. Sourced from CandidateNote when present.
   * @maxLength 1000
   */
  note?: string | null;
  /** Buy rate from the candidate row for this (opening, employee) pair, if a candidate row exists. Returned only when the caller has `opening:full_read` on the opening. */
  buyRate?: number | null;
  /** Sell rate from the candidate row. Same gate as buyRate. */
  sellRate?: number | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

/**
 * Employee on the opening's candidates list. Extends
 * OpeningStaffingEntryV2 with candidate-specific stage information.
 */
export type OpeningCandidateV2 = OpeningStaffingEntryV2 & {
  /** Candidate stage (e.g. CANDIDATE, CONFIRMED, DECLINED). Null when no stage has been assigned; not gated by opening:full_read — returned whenever the candidate record is visible. */
  stage?: string | null;
  /** Human-readable stage label. */
  stageDescription?: string | null;
};

/**
 * Aggregated kanban board view for one opening. Combines the data
 * previously fetched separately as candidates, shortlisted,
 * unsuitable, interested, contractee, kanban statuses, and likes.
 */
export interface StaffingBoardResponseV2 {
  /**
   * The ID of the opening this board belongs to.
   * @format uuid
   */
  openingId: string;
  /**
   * Type of the parent projectlike. Drives lane visibility on the
   * frontend (e.g. the Contracted lane is hidden for opportunities).
   * ABSENCE is never returned — the endpoint refuses absences with 404.
   */
  projectlikeType: "INTERNAL" | "EXTERNAL" | "OPPORTUNITY" | "IDLE";
  /**
   * All configured candidate kanban statuses for the tenant, in
   * display order. Inlined so the board renders from a single
   * request without a separate call to /v2/candidate/statuses.
   */
  statuses: CandidateKanbanStatusV2[];
  /**
   * One row per employee with any relation to this opening
   * (contractee, candidate, shortlisted, unsuitable, interested).
   * Each employee appears at most once; relation fields on the row
   * indicate which buckets they belong to.
   */
  employees: StaffingBoardEmployeeV2[];
}

/**
 * A single employee with all of their relations to this opening
 * attached. The frontend buckets each row into a kanban lane based
 * on the relation fields below.
 */
export interface StaffingBoardEmployeeV2 {
  /**
   * The ID of the employee.
   * @format uuid
   */
  employeeId: string;
  /** Display name of the employee. */
  name: string;
  /** Work email address of the employee. */
  email?: string;
  /**
   * File ID for the employee's avatar image. Null when the employee
   * has not set an avatar.
   * @format uuid
   */
  avatarFileId?: string | null;
  /**
   * Seniority level of the employee. Null when no seniority is set
   * on the employee.
   */
  seniority?: {
    /**
     * The ID of the seniority.
     * @format uuid
     */
    id?: string;
    /** Display name of the seniority. */
    name?: string;
  } | null;
  /**
   * Timestamp when this employee was set as the opening's
   * contractee. Null when the employee is not the contractee.
   * @format date-time
   */
  contractedAt?: string | null;
  /**
   * Candidate-specific fields when this employee has a
   * ReservationParticipant row on the opening. Null when the
   * employee appears on the board only via shortlisted, unsuitable,
   * interested, or contracted relations.
   */
  candidate?: StaffingBoardCandidateV2;
  /**
   * Timestamp when this employee was added to the opening's
   * shortlist. Null when no shortlisted relation exists.
   * @format date-time
   */
  shortlistedAt?: string | null;
  /**
   * Timestamp when this employee was marked unsuitable for the
   * opening. Null when no unsuitable relation exists.
   * @format date-time
   */
  unsuitableAt?: string | null;
  /**
   * Timestamp when this employee expressed interest in the opening.
   * Null when the employee has not expressed interest.
   * @format date-time
   */
  interestedAt?: string | null;
  /**
   * This employee's own staffing preference for this opening
   * (recorded via the show-opening preferences flow): true = thumbs
   * up, false = thumbs down, null = no preference recorded. The UI
   * renders this as a single tri-state thumb on the employee's
   * card; no aggregate count is shown.
   */
  liked?: boolean | null;
}

/**
 * Candidate-specific fields for an employee that has a
 * ReservationParticipant row on the opening.
 */
export type StaffingBoardCandidateV2 = {
  /**
   * Current candidate kanban status. Matches one of the entries in
   * StaffingBoardResponseV2.statuses[].status. Null when the
   * ReservationParticipant row has no kanban sub-status set.
   */
  status?: string | null;
  /**
   * Buy rate agreed for this candidate, in the opening's currency.
   * Null when no buy rate has been set.
   */
  buyRate?: number | null;
  /**
   * Sell rate agreed for this candidate, in the opening's currency.
   * Null when no sell rate has been set.
   */
  sellRate?: number | null;
  /**
   * Internal staffing note about this candidate. Null when no note
   * has been recorded.
   */
  note?: string | null;
  /**
   * Timestamp when this employee was added as a candidate on the
   * opening.
   * @format date-time
   */
  addedAt: string;
} | null;

export interface CandidateUpdateRequestV2 {
  /** The candidate status of the candidate */
  status?: string | null;
  /** The buy rate for this candidate */
  buyRate?: number | null;
  /** The sell rate for this candidate */
  sellRate?: number | null;
}

export interface CandidateNoteCreateRequestV2 {
  /**
   * The ID of the employee the note is about
   * @format uuid
   */
  employeeId: string;
  /**
   * Internal freetext note about this candidate. Empty strings are accepted; use the DELETE endpoint to remove the note row entirely.
   * @maxLength 1000
   */
  note: string;
}

export interface CandidateNoteResponseV2 {
  /** @format uuid */
  employeeId: string;
  note: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

/** The contractee assigned to an opening. */
export interface ContracteeResponseV2 {
  /**
   * The ID of the employee
   * @format uuid
   */
  id?: string;
  /** Work email of the employee */
  email?: string;
  /** Display name of the employee */
  name?: string;
  /**
   * File ID for the employee's avatar image
   * @format uuid
   */
  avatarFileId?: string;
  /** Whether this contractee is shown on CV exports generated for this opening. Defaults to true. */
  visibleInCv?: boolean;
}

export interface ContracteeCreateRequestV2 {
  /**
   * The ID of the employee to add as contractee
   * @format uuid
   */
  employeeId: string;
  /** Optional. Whether the new contractee is shown on CV exports for this opening. Defaults to true when omitted. */
  visibleInCv?: boolean;
}

/**
 * Patch body for updating a contractee on an opening. Only fields present
 * in the body are updated.
 */
export interface ContracteeUpdateRequestV2 {
  /** Optional. When provided, sets whether the contractee is shown on CV exports for this opening. */
  visibleInCv?: boolean;
}

export interface OpeningKanbanStatusV2 {
  /** The status identifier */
  status: string;
  /** The display order of this status */
  order: number;
  /** Custom display name for this status (tenant-configurable) */
  description?: string | null;
  /** Whether this status is system-defined and cannot be removed */
  fixed: boolean;
  /** The funnel stage this status belongs to */
  funnel?: string | null;
  /** The probability percentage associated with this funnel stage */
  funnelProbability?: number | null;
  /** Whether a subcontractor in this status can see the opening */
  visibleToSubcontractors: boolean;
}

export interface CandidateKanbanStatusV2 {
  /** The status identifier (e.g. INTERESTED, CANDIDATE, CONTRACTED) */
  status: string;
  /** The display order of this status */
  order: number;
  /** Custom display name for this status (tenant-configurable) */
  description?: string | null;
  /** Whether this status is system-defined and cannot be removed */
  fixed: boolean;
  /** Whether a subcontractor in this status can see the opening */
  visibleToSubcontractors: boolean;
}

export interface OpeningPriceWithCurrency {
  /**
   * The unique identifier of the price
   * @format uuid
   */
  id?: string;
  /** The price of the task */
  price?: number;
  /**
   * The start date of the price
   * @format date
   */
  startDate?: string;
  /** Whether the price is the default price */
  isDefault?: boolean;
  /** Format ISO 4217 */
  currencyCode?: string;
}

export interface OpeningPermission {
  /** Whether the user can update the opening */
  canUpdate?: boolean;
  /** Whether the user can delete the opening */
  canDelete?: boolean;
  /** Whether the user can manage candidates on the opening */
  canManageCandidates?: boolean;
  /** Whether the user can manage contractees on the opening */
  canManageContractees?: boolean;
  /** Whether the user can manage candidate status and rates on the opening */
  canManageCandidateStatus?: boolean;
  /** Whether the user can view the opening prices */
  canViewOpeningPrices?: boolean;
  /** Whether the user can view the subcontractor data */
  canViewSubcoData?: boolean;
  /** Whether the user can view the opening changelog */
  canViewChangelog?: boolean;
}

export interface OpportunityCreateRequest {
  externalId?: string;
  name?: string;
  description?: string;
  language?: string;
  segment?: string;
  relationships?: OpportunityRelationshipUpsertData[];
  opportunityData?: OpportunityData;
  financialData?: FinancialData;
}

export interface OpportunityUpdateRequest {
  externalId?: string;
  name?: string;
  description?: string;
  language?: string;
  segment?: string;
  relationships?: OpportunityRelationshipUpsertData[];
  opportunityData?: OpportunityData;
  financialData?: FinancialData;
}

export type OpportunityRelationshipUpsertData = Properties & {
  /** The type of relationship to create */
  relationship?:
    | "businessUnit"
    | "company"
    | "customer"
    | "endCustomer"
    | "manager"
    | "assistant"
    | "parentTeam"
    | "offering"
    | "skill"
    | "label"
    | "salesOwner"
    | "presalesOwner";
};

export interface OpportunityData {
  /** The opportunity value */
  value?: number;
  /** The opportunity probability */
  probability?: number;
  /** The opportunity stage */
  stage?: string;
  /** The opportunity status */
  status?: string;
  /** The opportunity created */
  created?: string;
  /** The opportunity updated */
  updated?: string;
  /** The opportunity published */
  published?: string;
  /** The opportunity proposalDue */
  proposalDue?: string;
  /** The opportunity expectedClosing */
  expectedClosing?: string;
  /** The opportunity closed */
  closed?: string;
  /** The ID of the sales owner for this Opportunity */
  salesOwnerId?: string;
  /** The ID of the pre-sales owner for this Opportunity */
  presalesOwnerId?: string;
  crmData?: {
    /** The key of the CRM entity */
    key?: string;
    /** The value of the CRM entity */
    value?: string;
  };
  /** The sales channel for this Opportunity */
  salesChannel?: string;
}

export interface FinancialData {
  /** The deal size */
  dealSize?: number;
  /** The planned hours */
  plannedHours?: number;
  /** The target hourly rate */
  targetHourlyRate?: number;
  /** The target margin */
  targetMargin?: number;
  /** The commercial model, TIME_MATERIALS or FIXED_PRICE */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /** The deal size currency */
  dealSizeCurrency?: string;
}

export interface OpportunityResponse {
  /** @format uuid */
  id?: string;
  /** The external ID of the opportunity */
  externalId?: string;
  /** The name of the opportunity */
  name?: string;
  /** The description of the opportunity */
  description?: string;
  /** The language of the opportunity */
  language?: string;
  /** The segment of the opportunity */
  segment?: string;
  /**
   * The date and time the opportunity was created
   * @format date-time
   */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  offerings?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  skills?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  labels?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  businessUnit?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  company?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  customer?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  endCustomer?: {
    /** @format uuid */
    id?: string;
    name?: string;
    externalId?: string;
  };
  manager?: {
    /** @format uuid */
    id?: string;
    name?: string;
    email?: string;
  };
  assistants?: {
    /** @format uuid */
    id?: string;
    name?: string;
    email?: string;
  }[];
  parentTeam?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  openings?: {
    /** @format uuid */
    id?: string;
    externalId?: string;
  }[];
  opportunityData?: OpportunityData;
  duration?: {
    startDate?: string;
    endDate?: string;
  };
  financialData?: {
    /** The currency of the project */
    dealSizeCurrency?: string;
  };
}

export type Properties = any;

export interface OtherCostBase {
  /**
   * The ID of the project or opportunity
   * @format uuid
   */
  projectlikeId: string;
  /** A descriptive title for the other cost */
  title: string;
  /**
   * The cost amount in project currency
   * @min 0
   */
  amount: number;
  /**
   * When the cost was or will be incurred
   * @format date
   */
  date: string;
  /** Optional detailed information about the other cost */
  description?: string;
  /** The commercial model for the other cost. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
}

export type OtherCostRequest = OtherCostBase;

export type OtherCostResponse = OtherCostBase & {
  /**
   * The unique identifier of the other cost
   * @format uuid
   */
  id: string;
  /**
   * Timestamp of creation
   * @format date-time
   */
  createdAt: string;
  /**
   * Timestamp of last update
   * @format date-time
   */
  updatedAt: string;
};

export interface EmployeeBasicInformation {
  firstName?: string | null;
  lastName?: string | null;
  formerName?: string | null;
  dateOfBirth?: string | null;
  nationalIdentificationNumber?: string | null;
  gender?: string | null;
  nationality?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  personalPhoneNumber?: string | null;
  personalEmail?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface EmployeeAddress {
  addressLine1?: string | null;
  addressLine2?: string | null;
  postalCode?: string | null;
  city?: string | null;
  stateProvince?: string | null;
  country?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface EmployeeEmergencyContact {
  fullName?: string | null;
  relation?: string | null;
  phoneNumber?: string | null;
  email?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface EmployeeMedicalInformation {
  allergiesAndDiets?: {
    allergies?:
      | {
          name: string;
          isLethal: boolean;
        }[]
      | null;
    diets?: string[] | null;
  };
  otherMedicalInformation?: string | null;
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface EmployeeOtherInformation {
  /** Map of custom field ID to field data and value */
  customFields: Record<string, HrCustomField>;
}

export interface SelectedProjectlike {
  /** @format uuid */
  projectlikeId?: string;
  name?: string;
  /** @format uuid */
  customerId?: string;
  customerName?: string;
}

export interface PriceList {
  /** @format uuid */
  id?: string;
  name?: string;
  isDefault?: boolean;
  currencyCode?: string;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  /** @format date-time */
  archivedAt?: string | null;
  priceListItems?: PriceListItem[];
  selectedForProjectlikes?: SelectedProjectlike[];
}

export interface PriceListItem {
  /** @format uuid */
  id?: string;
  /** @format uuid */
  roleId?: string | null;
  /** @format uuid */
  openingId?: string | null;
  /** @format uuid */
  taskId?: string | null;
  /** @format uuid */
  regionId?: string | null;
  /** @format uuid */
  seniorityId?: string | null;
  prices?: PriceListItemPrice[];
}

export interface PriceListItemWithCurrency {
  /** @format uuid */
  id?: string;
  /** Currency code for the default price list this item belongs to */
  currencyCode?: string;
  /** @format uuid */
  roleId?: string | null;
  /** @format uuid */
  openingId?: string | null;
  /** @format uuid */
  taskId?: string | null;
  /** @format uuid */
  regionId?: string | null;
  /** @format uuid */
  seniorityId?: string | null;
  prices?: PriceListItemPrice[];
}

export interface DefaultPriceListItemWithCurrency {
  /** Currency code for the default price list this item belongs to */
  currencyCode: string;
  /** @format uuid */
  roleId?: string | null;
  /** @format uuid */
  regionId?: string | null;
  /** @format uuid */
  seniorityId?: string | null;
  prices?: DefaultPriceListItemPrice[];
}

export interface DefaultPriceListItemPrice {
  price?: number;
  /** @format date */
  startDate?: string | null;
}

export interface PriceListItemCreate {
  /** @format uuid */
  roleId?: string | null;
  /** @format uuid */
  openingId?: string | null;
  /** @format uuid */
  taskId?: string | null;
  /** @format uuid */
  regionId?: string | null;
  /** @format uuid */
  seniorityId?: string | null;
  prices?: PriceListItemPriceCreate[];
}

export interface PriceListItemPrice {
  /** @format uuid */
  id?: string;
  price?: number;
  /** @format date */
  startDate?: string | null;
  /** @format date-time */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
}

export interface PriceListItemPriceCreate {
  price: number;
  /** @format date */
  startDate?: string | null;
}

export interface PriceListItemPriceUpdate {
  /** @format uuid */
  id: string;
  price: number;
  /** @format date */
  startDate?: string | null;
}

export interface ProjectlikeOpeningsResponseV2 {
  openings?: ProjectlikeOpeningV2[];
  /** The interval type used for grouping allocations and candidate availability */
  intervalType?: "week" | "month";
}

/**
 * An opening with per-interval allocation data. Includes either a contractee or
 * candidates with their per-interval availability (when no contractee is assigned).
 * Only openings that have allocation during the requested date range are returned.
 */
export interface ProjectlikeOpeningV2 {
  /** @format uuid */
  id?: string;
  /** @format uuid */
  roleId?: string;
  roleName?: string;
  /** @format uuid */
  seniorityId?: string;
  seniorityName?: string;
  /** @format date */
  startDate?: string;
  /** @format date */
  endDate?: string;
  /** The staffing status of the opening */
  status?: string;
  probability?: number;
  /** The allocation mode of the opening */
  allocationMode?: AllocationModeEnum;
  billable?: boolean;
  description?: string;
  workType?: string;
  /** The region of the opening */
  region?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  skills?: RequirementSkillConnection[];
  labels?: LabeledAsConnection[];
  /**
   * Per-interval allocation for this opening, keyed by date string (e.g., "2026-04-01").
   * Uses the same calculation logic as calculateNormalizedAllocations.
   */
  allocation?: Record<string, OpeningAllocationInterval>;
  /** The contractee assigned to this opening (mutually exclusive with candidates) */
  contractee?: EmployeeConnection;
  /** Candidates for this opening, each with per-interval availability. Only populated when there is no contractee. */
  candidates?: CandidateWithAvailabilityV2[];
  /** The opening this opening is staged to merge into (from mergeTargetReservationId). Subject to scope visibility. */
  connectedTargetOpening?: ConnectedOpeningV2;
  /** Openings that have this opening as their merge target (inverse of mergeTargetReservationId). Subject to scope visibility. */
  connectedSourceOpenings?: ConnectedOpeningV2[];
  _permissions?: ProjectlikeOpeningPermission;
}

/** A reference to an opening connected via merge target/source, with its projectlike context and per-interval allocation across the opening's full lifetime. */
export interface ConnectedOpeningV2 {
  /** @format uuid */
  id?: string;
  /** @format uuid */
  projectlikeId?: string;
  projectlikeName?: string;
  /**
   * Per-interval allocation for the connected opening across its full lifetime,
   * keyed by date string (e.g., "2026-04-01"). Uses the same interval type as the parent request.
   */
  allocation?: Record<string, OpeningAllocationInterval>;
}

/** Allocation data for an opening in a single interval. */
export interface OpeningAllocationInterval {
  /**
   * Total allocation percentage for this opening in this interval.
   * @format float
   */
  total?: number;
  /**
   * Probability-weighted allocation.
   * @format float
   */
  weighted?: number;
  /**
   * Contracted allocation (non-zero only when the opening has a contractee).
   * @format float
   */
  contracted?: number;
  /** @format float */
  totalHours?: number;
  /** @format float */
  weightedHours?: number;
  /** @format float */
  contractedHours?: number;
  /**
   * Working hours for this interval.
   * @format float
   */
  workingHours?: number;
  /** @format float */
  totalFte?: number;
  /** @format float */
  weightedFte?: number;
  /** @format float */
  contractedFte?: number;
}

/** A candidate with their per-interval availability across all their openings. */
export interface CandidateWithAvailabilityV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  email?: string;
  /** @format uuid */
  avatarFileId?: string;
  /**
   * Per-interval availability for this candidate across all their openings,
   * keyed by date string (e.g., "2026-04-01"). Uses the same logic as
   * calculateNormalizedAvailability / calculateAvailabilityByRange.
   */
  availability?: Record<string, CandidateAvailabilityInterval>;
}

/** A candidate's availability for a single interval. */
export interface CandidateAvailabilityInterval {
  /**
   * Total allocation across all the candidate's openings in this interval.
   * @format float
   */
  total?: number;
  /** Whether the candidate is employed during this interval. */
  employed?: boolean;
  /**
   * Probability-weighted allocation summed across openings.
   * @format float
   */
  weighted?: number;
  /**
   * Allocation from contracted openings only.
   * @format float
   */
  contracted?: number;
  /** @format float */
  totalHours?: number;
  /** @format float */
  weightedHours?: number;
  /** @format float */
  contractedHours?: number;
  /**
   * The candidate's working hours for this interval (from their country's work calendar).
   * @format float
   */
  workingHours?: number;
  /** @format float */
  totalFte?: number;
  /** @format float */
  weightedFte?: number;
  /** @format float */
  contractedFte?: number;
}

export interface ProjectlikeOpeningPermission {
  /** Whether the user can update the opening */
  canUpdate?: boolean;
  /** Whether the user can delete the opening */
  canDelete?: boolean;
  /** Whether the user can manage candidates on the opening */
  canManageCandidates?: boolean;
  /** Whether the user can manage contractees on the opening */
  canManageContractees?: boolean;
}

export interface ProjectCreateRequest {
  externalId?: string;
  name?: string;
  description?: string;
  language?: string;
  segment?: string;
  projectType?: "INTERNAL" | "EXTERNAL" | "ABSENCE" | "IDLE";
  /** Format is ISO 4217 */
  projectCurrency?: string;
  /**
   * Override time reporting permission for this specific project. This value takes highest priority over global and role-specific permissions from time reporting settings.
   *
   * **Allowed Values:**
   * - **NULL**: Use global/role-specific permissions from time reporting settings (default behavior)
   * - **ANYONE**: Any employee can report time, regardless of contract status. Employee date restrictions still apply.
   * - **ONLY_CONTRACTED**: Only employees with active contracts (reservations) can report time. Employee date restrictions still apply.
   * - **ONLY_CONTRACTED_WITH_ALLOCATION**: Only contracted employees can report time, and only within their allocation period (reservation start/end dates). Employee date restrictions also apply.
   * - **NO_ONE**: No one can report time to this project, regardless of contract status or other permissions.
   *
   * **Permission Resolution Order:**
   * 1. Project-level override (this field) - highest priority
   * 2. Role-specific permission (if employee has matching accessRole)
   * 3. Global permission (accessRole = null) - lowest priority
   *
   * **Additional Restrictions (always enforced regardless of permission level):**
   * - Disabled employees cannot report time
   * - Cannot report time before employee start date
   * - Cannot report time after employee end date
   * - For EXTERNAL/INTERNAL projects: Cannot report to projects in STAGING or FINISHED stage
   *
   * See time reporting settings API for more details on permission configuration.
   */
  timeReportingPermissionOverride?:
    | "ANYONE"
    | "ONLY_CONTRACTED"
    | "ONLY_CONTRACTED_WITH_ALLOCATION"
    | "NO_ONE"
    | null;
  /** @example [{"relationship":"endCustomer","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"skill","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: ProjectRelationshipUpsertData[];
  projectData?: ProjectData;
}

export interface ProjectUpdateRequest {
  externalId?: string;
  name?: string;
  /** Format is ISO 4217 */
  projectCurrency?: string;
  /** The commercial model for the project */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  description?: string;
  language?: string;
  segment?: string;
  projectType?: "INTERNAL" | "EXTERNAL" | "ABSENCE" | "IDLE";
  /**
   * Override time reporting permission for this specific project. This value takes highest priority over global and role-specific permissions from time reporting settings.
   *
   * **Allowed Values:**
   * - **NULL**: Use global/role-specific permissions from time reporting settings (default behavior)
   * - **ANYONE**: Any employee can report time, regardless of contract status. Employee date restrictions still apply.
   * - **ONLY_CONTRACTED**: Only employees with active contracts (reservations) can report time. Employee date restrictions still apply.
   * - **ONLY_CONTRACTED_WITH_ALLOCATION**: Only contracted employees can report time, and only within their allocation period (reservation start/end dates). Employee date restrictions also apply.
   * - **NO_ONE**: No one can report time to this project, regardless of contract status or other permissions.
   *
   * **Permission Resolution Order:**
   * 1. Project-level override (this field) - highest priority
   * 2. Role-specific permission (if employee has matching accessRole)
   * 3. Global permission (accessRole = null) - lowest priority
   *
   * **Additional Restrictions (always enforced regardless of permission level):**
   * - Disabled employees cannot report time
   * - Cannot report time before employee start date
   * - Cannot report time after employee end date
   * - For EXTERNAL/INTERNAL projects: Cannot report to projects in STAGING or FINISHED stage
   *
   * See time reporting settings API for more details on permission configuration.
   */
  timeReportingPermissionOverride?:
    | "ANYONE"
    | "ONLY_CONTRACTED"
    | "ONLY_CONTRACTED_WITH_ALLOCATION"
    | "NO_ONE"
    | null;
  /** @example [{"relationship":"customer","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"skill","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: ProjectRelationshipUpsertData[];
  projectData?: ProjectData;
}

export type ProjectRelationshipUpsertData = RelationshipCreateData & {
  /** The type of relationship to create */
  relationship?:
    | "businessUnit"
    | "company"
    | "customer"
    | "endCustomer"
    | "manager"
    | "assistant"
    | "parentTeam"
    | "offering"
    | "skill"
    | "label"
    | "createdFromOpportunityId";
};

export interface ProjectResponse {
  /** @format uuid */
  id?: string;
  /** The external ID of the project */
  externalId?: string;
  /** The name of the project */
  name?: string;
  /** The description of the project */
  description?: string;
  /** The language of the project */
  language?: string;
  /** The segment of the project */
  segment?: string;
  /**
   * The date and time the project was created
   * @format date-time
   */
  createdAt?: string;
  /** @format date-time */
  updatedAt?: string;
  offerings?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  skills?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  labels?: {
    /** @format uuid */
    id?: string;
    name?: string;
  }[];
  businessUnit?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  company?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  customer?: {
    /** @format uuid */
    id?: string;
    name?: string;
    /** The external ID of the customer */
    externalId?: string;
    /** The business ID of the customer */
    businessId?: string;
    /** The financial ID of the customer */
    financialId?: string;
  };
  endCustomer?: {
    /** @format uuid */
    id?: string;
    name?: string;
    externalId?: string;
  };
  manager?: {
    /** @format uuid */
    id?: string;
    name?: string;
    email?: string;
  };
  assistants?: {
    /** @format uuid */
    id?: string;
    name?: string;
    email?: string;
  }[];
  parentTeam?: {
    /** @format uuid */
    id?: string;
    name?: string;
  };
  openings?: {
    /** @format uuid */
    id?: string;
    externalId?: string;
  }[];
  projectData?: ProjectData;
  financialData?: {
    /** The currency of the project */
    dealSizeCurrency?: string;
    /** The commercial model for the project */
    commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  };
  duration?: {
    startDate?: string;
    endDate?: string;
  };
}

export interface ProjectData {
  /** The ID of the opportunity from which this project was created */
  createdFromOpportunityId?: string;
  /** Reference usage state. If omitted/null, treat as NONE. */
  referenceState?:
    | "NONE"
    | "NOT_A_REFERENCE"
    | "INTERNAL"
    | "EXTERNAL_CONFIDENTIAL"
    | "PUBLIC";
  /** Internal notes for how to use the reference */
  referenceInternalNotes?: string;
  /** The name of the reference project */
  referenceProjectName?: string;
  /** The name of the reference customer */
  referenceCustomerName?: string;
  /** The ID of the reference customer */
  referenceCustomer?: string;
  /** The ID of the reference project */
  referenceProject?: string;
  /** The reference challenge */
  referenceChallenge?: string;
  /** The reference solution */
  referenceSolution?: string;
  /** The reference result */
  referenceResult?: string;
  /** The reference quote */
  referenceQuote?: string;
  /** The author of the reference quote */
  referenceQuoteAuthor?: string;
  /** Whether the project is self-allocated */
  selfAllocation?: boolean;
  /** The CV description */
  cvDescription?: string;
  /** Whether the project is confidential */
  confidential?: boolean;
  /** The project stage */
  projectStage?: string;
  /** JSON object with string keys and array of strings as values */
  externalIds?: Record<string, string[]>;
}

export interface UpdateTaskRequest {
  /** The name of the task */
  name?: string;
  /** The description of the task */
  description?: string;
  /** Whether the task is active */
  active?: boolean;
  /**
   * The external ID of the task. Omit to leave the value unchanged.
   * Send `null` (or an empty string) to clear the column.
   */
  externalId?: string | null;
  /** Whether the task is billable */
  billable?: boolean;
  /** Whether the task is marked as default */
  defaultTemplate?: boolean;
  /** The commercial model for the task. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * External product identifier linking this task to a billing product.
   * @maxLength 128
   */
  taskProductExternalId?: string | null;
}

export interface CreateTaskRequest {
  /** The name of the task */
  name?: string;
  /** The description of the task */
  description?: string;
  /** Whether the task is active */
  active?: boolean;
  /** The external ID of the task */
  externalId?: string;
  /** Whether the task is billable */
  billable?: boolean;
  /** Whether the task is marked as default */
  defaultTemplate?: boolean;
  /** The commercial model for the task. If not specified, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /**
   * External product identifier linking this task to a billing product.
   * @maxLength 128
   */
  taskProductExternalId?: string;
}

export interface CreateTaskPriceRequest {
  /**
   * The price of the task
   * @example 100.5
   */
  price?: number;
  /**
   * The currency of the task in ISO 4217 format
   * @example "EUR"
   */
  currencyCode?: string;
  /**
   * The start date of the task indicating when the price is valid from. If null or empty the price is valid from the beginning of the task
   * @example "2024-10-30"
   */
  startDate?: string;
}

export interface UpdateTaskPriceRequest {
  /**
   * The price of the task
   * @example 100.5
   */
  price?: number;
  /**
   * The currency of the task in ISO 4217 format
   * @example "EUR"
   */
  currencyCode?: string;
  /**
   * The start date of the task indicating when the price is valid from. If null or empty the price is valid from the beginning of the task
   * @example "2024-10-30"
   */
  startDate?: string;
}

export interface TaskPriceResponse {
  /**
   * The unique identifier of the price
   * @format uuid
   */
  id?: string;
  /** The currency of the price */
  currencyCode?: string;
  /** The price of the task */
  price?: number;
  /**
   * The start date of the price
   * @format date
   */
  startDate?: string;
}

export interface TaskResponse {
  /**
   * The unique identifier of the task
   * @format uuid
   */
  id?: string;
  /** The name of the task */
  name?: string;
  /** The description of the task */
  description?: string;
  /**
   * Id of the project the task belongs to
   * @format uuid
   */
  projectId?: string;
  /** Whether the task is billable or not */
  billable?: boolean;
  /** Whether the task is active or not */
  active?: boolean;
  /** Whether the task is a default template */
  defaultTemplate: boolean;
  /**
   * When this task was copied from a global template onto the
   * project, the id of the source template. Null for tasks created
   * directly on the project and for the template rows themselves.
   * Used to dedupe templates already copied onto the project when
   * rendering the "Available" tasks list.
   * @format uuid
   */
  parentTaskId?: string | null;
  /** The commercial model for the task. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * The date and time when the task was created
   * @format date-time
   */
  createdAt?: string;
  /**
   * The date and time when the task was last updated
   * @format date-time
   */
  updatedAt?: string;
  /**
   * External product identifier linking this task to a billing product
   * @maxLength 128
   */
  taskProductExternalId?: string | null;
  /** External identifier for the task, used by integrations to round-trip task references. */
  externalId?: string | null;
  priceListItems?: {
    /**
     * The unique identifier of the price
     * @format uuid
     */
    id?: string;
    /** The currency of the price */
    currencyCode?: string;
    /** The price of the task */
    price?: number;
    /**
     * The start date of the price
     * @format date
     */
    startDate?: string;
  }[];
}

export interface TaskResponseWithoutPrices {
  /**
   * The unique identifier of the task
   * @format uuid
   */
  id?: string;
  /** The name of the task */
  name?: string;
  /** The description of the task */
  description?: string;
  /**
   * Id of the project the task belongs to
   * @format uuid
   */
  projectId?: string;
  /** Whether the task is billable or not */
  billable?: boolean;
  /** Whether the task is active or not */
  active?: boolean;
  /** Whether the task is a default template */
  defaultTemplate: boolean;
  /** The commercial model for the task. If null, inherits from project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /**
   * The date and time when the task was created
   * @format date-time
   */
  createdAt?: string;
  /**
   * The date and time when the task was last updated
   * @format date-time
   */
  updatedAt?: string;
  /**
   * External product identifier linking this task to a billing product
   * @maxLength 128
   */
  taskProductExternalId?: string | null;
  /** External identifier for the task, used by integrations to round-trip task references. */
  externalId?: string | null;
}

export interface ProjectResponseV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  externalId?: string | null;
  description?: string | null;
  language?: string | null;
  segment?: string | null;
  projectType?: "INTERNAL" | "EXTERNAL" | "ABSENCE" | "IDLE";
  createdAt?: string;
  updatedAt?: string;
  /** @format date */
  startDate?: string | null;
  /** @format date */
  endDate?: string | null;
  workdays?: number | null;
  /**
   * The completion percentage of the project (0-1)
   * @format double
   */
  completion?: number | null;
  /**
   * The ID of the project this project is merged to
   * @format uuid
   */
  mergeTo?: string | null;
  /** The name of the project this project is merged to */
  mergeToName?: string;
  company?: OrganizationUnitRef;
  businessUnit?: OrganizationUnitRef;
  parentTeam?: OrganizationUnitRef;
  customer?: CustomerRef;
  manager?: ManagerRef;
  assistants?: AssistantRef[];
  endCustomer?: CustomerRef;
  /**
   * Override time reporting permission for this specific project.
   * Null means use global/role-specific permissions from time reporting settings.
   */
  timeReportingPermissionOverride?:
    | "ANYONE"
    | "ONLY_CONTRACTED"
    | "ONLY_CONTRACTED_WITH_ALLOCATION"
    | "NO_ONE"
    | null;
  subcategory?: SubcategoryRef;
  projectData?: ProjectDataV2;
  financialData?: FinancialDataV2;
  skills?: ProjectSkillV2[];
  offerings?: ProjectOfferingV2[];
  labels?: ProjectLabelV2[];
  /** The IDs of all openings on this project */
  openingIds?: string[];
  /** The total number of openings on this project */
  openingCount?: number;
  /** The number of openings that have a contractee */
  openingContracteeCount?: number;
}

export type ManagerRef = {
  /** @format uuid */
  id?: string;
  name?: string;
  email?: string | null;
  avatarFileId?: string | null;
  firstName?: string | null;
  lastName?: string | null;
  rotation?: string | null;
  segment?: string | null;
  title?: string | null;
} | null;

export interface AssistantRef {
  /** @format uuid */
  id?: string;
  name?: string;
  email?: string | null;
  avatarFileId?: string | null;
  firstName?: string | null;
  lastName?: string | null;
}

export interface SourceOpportunityV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  status?: string;
  /** @format timestamp */
  updatedAt?: string;
}

export type ProjectDataV2 = {
  projectStage?: string | null;
  externalIds?: Record<string, string[]> | null;
  selfAllocation?: boolean | null;
  /** @format uuid */
  createdFromOpportunityId?: string | null;
} | null;

export interface ProjectSkillV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  category?: string | null;
  description?: string | null;
}

export interface ProjectOfferingV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  description?: string | null;
}

export interface ProjectLabelV2 {
  /** @format uuid */
  id?: string;
  name?: string;
  color?: string | null;
  category?: string | null;
  description?: string | null;
}

/** Extended project response with reference data. Used for single-resource endpoints (getById). */
export type ProjectDetailResponseV2 = ProjectResponseV2 & {
  referenceData?: ReferenceDataV2;
} & {
  /** The opportunities that have been merged into this project */
  sourceOpportunities?: SourceOpportunityV2[];
} & object;

export type ReferenceDataV2 = {
  /** Reference usage state. If null, treat as NONE. */
  referenceState?:
    | "NONE"
    | "NOT_A_REFERENCE"
    | "INTERNAL"
    | "EXTERNAL_CONFIDENTIAL"
    | "PUBLIC"
    | null;
  /** Internal notes for how to use the reference */
  referenceInternalNotes?: string | null;
  /** The name of the reference project */
  referenceProjectName?: string | null;
  /** The name of the reference customer */
  referenceCustomerName?: string | null;
  /** The reference challenge */
  referenceChallenge?: string | null;
  /** The reference solution */
  referenceSolution?: string | null;
  /** The reference result */
  referenceResult?: string | null;
  /** The reference quote */
  referenceQuote?: string | null;
  /** The author of the reference quote */
  referenceQuoteAuthor?: string | null;
  /** The CV description */
  cvDescription?: string | null;
  /** Whether the project should be considered confidential when generating CV */
  confidential?: boolean | null;
} | null;

/** Financial and administrative settings for a project or opportunity. */
export interface ProjectSettingsResponse {
  /** The customer who will receive invoices for this project. */
  invoiceCustomer?: {
    /**
     * The unique identifier of the customer.
     * @format uuid
     */
    id?: string;
    /** The name of the customer. */
    name?: string;
    /** The external identifier of the customer. */
    externalId?: string;
  } | null;
  /** The primary contact person for invoicing. */
  contactPerson?: string;
  /** Defines how invoices should be grouped (e.g., by project, by employee). */
  invoiceGrouping?: string;
  /** Customer's internal reference number for invoices. */
  referenceNumber?: string;
  /** Purchase Order (PO) number provided by the customer. */
  poNumber?: string;
  /** The payment term in days. */
  paymentTerm?: number;
  /** The commercial model for the project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /** Determines how fixed price is calculated for the project. */
  fixedPriceSource?: "SCHEDULED_FEES" | "REVENUE_RECOGNITION";
  /** The currency code (e.g., EUR, USD) of the project. */
  currency?: string;
  /** The price list used for the project's rates. */
  selectedPriceList?: {
    /**
     * The unique identifier of the price list.
     * @format uuid
     */
    id?: string;
    /** The name of the price list. */
    name?: string;
  } | null;
  /** The geographical region the project belongs to. */
  region?: {
    /**
     * The unique identifier of the region.
     * @format uuid
     */
    id?: string;
    /** The name of the region. */
    name?: string;
  } | null;
}

/** Request body for updating project or opportunity settings. */
export interface ProjectSettingsUpdateRequest {
  /**
   * The unique identifier of the customer for invoicing.
   * @format uuid
   */
  invoiceCustomer?: string | null;
  /** The primary contact person for invoicing. */
  contactPerson?: string | null;
  /** Defines how invoices should be grouped. */
  invoiceGrouping?: string | null;
  /** Customer's internal reference number for invoices. */
  referenceNumber?: string | null;
  /** Purchase Order (PO) number. */
  poNumber?: string | null;
  /** The payment term in days. */
  paymentTerm?: number | null;
  /** The commercial model for the project. */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE" | null;
  /** Determines how fixed price is calculated for the project. */
  fixedPriceSource?: "SCHEDULED_FEES" | "REVENUE_RECOGNITION" | null;
  /** The currency code of the project. */
  currency?: string | null;
  /**
   * The unique identifier of the selected price list.
   * @format uuid
   */
  selectedPriceListId?: string | null;
  /**
   * The unique identifier of the region.
   * @format uuid
   */
  regionId?: string | null;
}

export interface RevenueRecognitionBase {
  /**
   * UUID of the project or opportunity this revenue recognition entry belongs to.
   *
   * This links the revenue recognition to a specific project for financial tracking
   * and reporting purposes.
   * @format uuid
   * @example "abc12345-e89b-12d3-a456-426614174000"
   */
  projectlikeId?: string;
  /**
   * The month for which revenue is being recognized, in YYYY-MM-DD format.
   *
   * **Important:** Must be the first day of the month (day must be 01).
   * For example, use "2024-03-01" for March 2024.
   *
   * **Unique constraint:** Only one revenue recognition entry can exist per
   * project per month. Attempting to create a duplicate will result in a 409 Conflict error.
   * @format date
   * @example "2024-03-01"
   */
  month?: string;
  /**
   * The amount of revenue recognized for this project in this month, in the project's currency.
   *
   * This represents the revenue that can be recognized according to accounting standards,
   * typically based on percentage-of-completion or other revenue recognition methods.
   *
   * Can be positive (revenue recognized) or negative (revenue reversal).
   * @example 15000
   */
  recognizedRevenue?: number;
  /**
   * Explanation or notes about this revenue recognition entry.
   *
   * This field is required and should provide business justification for the recognized
   * amount. It's used for audit trail and helps explain the basis for revenue recognition.
   *
   * **Examples:**
   * - "Revenue recognized based on 60% project completion using cost-to-cost method"
   * - "Rounded down for safety margin"
   * @example "Revenue recognized based on 60% project completion using cost-to-cost method"
   */
  comment?: string;
  /**
   * The date when this revenue recognition valuation was performed, in YYYY-MM-DD format.
   *
   * The forecasted values for this revenue recognition entry were calculated on this date.
   * @format date
   * @example "2024-03-15"
   */
  valuationDate?: string;
  /**
   * When true, this record cannot be modified or deleted. Used to prevent changes to
   * finalized financial data.
   *
   * **Important:** Locked entries must be unlocked (set to false) before they can be
   * updated or deleted. Attempting to modify or delete a locked entry will result in
   * a 400 Bad Request error.
   *
   * **Use cases:**
   * - Locking entries after month-end close
   * - Preventing changes to audited financial data
   * - Protecting entries that have been reported externally
   * @default false
   * @example false
   */
  isLocked?: boolean;
  /**
   * Total costs accumulated for the project up to the end of the month (optional).
   *
   * Used in percentage-of-completion calculations. Represents all costs incurred
   * from project start through the end of the month.
   * @example 36000
   */
  cumulativeCosts?: number | null;
  /**
   * Estimated total costs for the entire project (optional).
   *
   * Used in percentage-of-completion calculations. Represents the expected total
   * cost when the project is complete (estimate at completion).
   * @example 60000
   */
  forecastedCosts?: number | null;
  /**
   * Target revenue for the entire project (optional).
   *
   * The total contracted or expected revenue for the project. Used as the basis
   * for calculating recognized revenue percentages.
   * @example 100000
   */
  targetDealSize?: number | null;
  /**
   * Calculated cumulative revenue recognition based on cost-to-cost method (optional).
   *
   * This is typically calculated as: (cumulativeCosts / forecastedCosts) * targetDealSize
   *
   * Represents the total revenue that should be recognized from project start through
   * the end of the month based on percentage-of-completion.
   * @example 60000
   */
  cumulativeCalculatedRevenueRecognition?: number | null;
  /**
   * Sum of revenue recognized in all previous months (optional).
   *
   * Used to calculate the current month's recognition amount. The difference between
   * cumulativeCalculatedRevenueRecognition and previouslyRecognizedRevenue gives
   * the amount to recognize in the current month.
   * @example 45000
   */
  previouslyRecognizedRevenue?: number | null;
  /**
   * Snapshot of the warranty period amount at the time of save (optional).
   *
   * Captured from the project's warranty configuration for historical comparison.
   * @example 10000
   */
  warrantyValue?: number | null;
  /**
   * Snapshot of the target deal size minus the warranty amount at the time of save (optional).
   *
   * Calculated as targetDealSize - warrantyValue for historical comparison.
   * @example 90000
   */
  targetDealSizeExcludingWarranty?: number | null;
}

/**
 * Request body for creating a new revenue recognition entry.
 *
 * **Required fields:** projectlikeId, month, recognizedRevenue, comment, valuationDate
 *
 * **Optional fields:** isLocked, cumulativeCosts, forecastedCosts, targetDealSize,
 * cumulativeCalculatedRevenueRecognition, previouslyRecognizedRevenue,
 * warrantyValue, targetDealSizeExcludingWarranty
 *
 * **Note:** The `lastUpdatedBy` field is automatically set to the current user and should
 * not be included in the request.
 */
export type RevenueRecognitionCreateRequest = UtilRequiredKeys<
  RevenueRecognitionBase,
  "projectlikeId" | "month" | "recognizedRevenue" | "comment" | "valuationDate"
>;

/**
 * Partial update request for a revenue recognition entry. Include only the fields you want to change.
 *
 * All fields are optional - omitted fields will retain their current values.
 *
 * **Restrictions:**
 * - Cannot update entries where `isLocked: true` (unlock first)
 * - The `lastUpdatedBy` field is automatically updated to the current user
 * - Changing `month` may cause conflict if duplicate entry exists
 */
export interface RevenueRecognitionUpdateRequest {
  /**
   * The month for revenue recognition (must be first day of month).
   *
   * **Warning:** Changing this may cause a 409 Conflict if another entry exists
   * for the new month.
   * @format date
   * @example "2024-04-01"
   */
  month?: string;
  /**
   * The amount of revenue recognized for this month
   * @example 17500
   */
  recognizedRevenue?: number;
  /**
   * Updated explanation or notes about this revenue recognition entry
   * @example "Updated after final cost review - adjusted from 60% to 70% completion"
   */
  comment?: string;
  /**
   * The date when this revenue recognition valuation was performed
   * @format date
   * @example "2024-03-20"
   */
  valuationDate?: string;
  /**
   * Lock or unlock the entry. Set to true to prevent further modifications,
   * or false to allow updates.
   * @example true
   */
  isLocked?: boolean;
  /**
   * Updated total costs accumulated for the project
   * @example 42000
   */
  cumulativeCosts?: number | null;
  /**
   * Updated estimated total costs for the entire project
   * @example 65000
   */
  forecastedCosts?: number | null;
  /**
   * Updated target revenue for the entire project
   * @example 105000
   */
  targetDealSize?: number | null;
  /**
   * Updated calculated cumulative revenue recognition
   * @example 68000
   */
  cumulativeCalculatedRevenueRecognition?: number | null;
  /**
   * Updated sum of revenue recognized in all previous months
   * @example 50500
   */
  previouslyRecognizedRevenue?: number | null;
  /**
   * Updated warranty period amount snapshot
   * @example 10000
   */
  warrantyValue?: number | null;
  /**
   * Updated target deal size excluding warranty snapshot
   * @example 90000
   */
  targetDealSizeExcludingWarranty?: number | null;
}

/**
 * Complete revenue recognition entry representation including system-managed fields.
 *
 * This includes all user-provided data plus read-only fields managed by the system
 * such as id, lastUpdatedBy, createdAt, updatedAt, and isUpdated.
 */
export type RevenueRecognitionResponse = UtilRequiredKeys<
  RevenueRecognitionBase,
  | "projectlikeId"
  | "month"
  | "recognizedRevenue"
  | "comment"
  | "valuationDate"
  | "isLocked"
> & {
  /**
   * Unique identifier for the revenue recognition entry (generated by system).
   *
   * This UUID is automatically generated when the entry is created and cannot be changed.
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id: string;
  /**
   * UUID of the employee who last updated this revenue recognition entry (system-managed).
   *
   * This field is automatically set to the current user when the entry is created
   * and updated to the current user on each modification. Used for audit trail and accountability.
   * @format uuid
   * @example "user123-e89b-12d3-a456-426614174000"
   */
  lastUpdatedBy: string;
  /**
   * Timestamp when the revenue recognition entry was created (ISO 8601 format).
   *
   * Automatically set by the system on creation.
   * @format date-time
   * @example "2024-03-15T09:30:00Z"
   */
  createdAt: string;
  /**
   * Timestamp of the last update to the revenue recognition entry (ISO 8601 format).
   *
   * Automatically updated by the system whenever the entry is modified.
   * @format date-time
   * @example "2024-03-15T14:22:00Z"
   */
  updatedAt: string;
  /**
   * Indicates whether this entry has been modified since creation.
   *
   * This is true when updatedAt differs from createdAt, meaning the entry has been updated
   * at least once after its initial creation.
   * @example false
   */
  isUpdated: boolean;
};

/** Response returned when a revenue recognition entry is successfully deleted */
export interface RevenueRecognitionDeleteResponse {
  /**
   * ID of the deleted revenue recognition entry
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
}

/**
 * Monthly revenue recognition data point in a timeline.
 *
 * Represents revenue recognition for a single month, including the monthly amount,
 * cumulative total, and whether the data is forecasted or user-entered.
 */
export interface MonthlyRevenueRecognitionResponse {
  /**
   * First day of the month (YYYY-MM-DD format).
   *
   * Represents the month for which this revenue data applies.
   * @format date
   * @example "2024-03-01"
   */
  month: string;
  /**
   * Revenue recognized in this specific month.
   *
   * For months with user-entered revenue recognition entries, this is the actual value.
   * For unfilled months, this is the forecasted revenue based on cost progression.
   * @example 15000
   */
  recognizedRevenue: number;
  /**
   * Cumulative sum of recognized revenue from the first month to this month.
   *
   * This accumulates both actual (user-entered) and forecasted revenue values
   * from the project start through the end of this month.
   * @example 45000
   */
  cumulativeRevenue: number;
  /**
   * Whether this data represents forecasted values (true) or user-entered actual values (false).
   * @example false
   */
  isForecast: boolean;
}

/** Warranty period configuration for a project */
export interface WarrantyPeriodResponse {
  /**
   * End date of the warranty period. Null means no warranty period is configured.
   * @format date
   * @example "2026-06-30"
   */
  warrantyPeriodEndDate: string | null;
  /**
   * Revenue amount set aside for the warranty period. Null means no amount is configured.
   * @example 10000
   */
  warrantyPeriodAmount: number | null;
}

/**
 * Request to update warranty period configuration.
 * Both fields must be present or absent together — setting only one to a value
 * while the other is or would remain null is rejected.
 */
export interface WarrantyPeriodUpdateRequest {
  /**
   * End date of the warranty period. Must be set together with warrantyPeriodAmount.
   * Set both to null to disable the warranty period.
   * @format date
   * @example "2026-06-30"
   */
  warrantyPeriodEndDate?: string | null;
  /**
   * Revenue amount set aside for the warranty period. Must be non-negative.
   * Must be set together with warrantyPeriodEndDate. Set both to null to clear.
   * @min 0
   * @example 10000
   */
  warrantyPeriodAmount?: number | null;
}

export interface RevenueRecognitionForecastResponse {
  /** Sum of FIXED_PRICE target revenues */
  targetDealSize: number;
  /** Sum of all recognized revenue */
  recognized: number;
  /** Target deal size minus recognized */
  remaining: number;
  /** Target deal size minus effective warranty amount */
  targetDealSizeExcludingWarranty: number;
  /** ISO 4217 currency code */
  currencyCode: string;
  months: ForecastMonthResponse[];
  warrantyPeriod: WarrantyPeriodInfoResponse;
  /** Scheduled fees for this project (all commercial models). */
  scheduledFees: ForecastScheduledFeeResponse[];
}

export interface ForecastMonthResponse {
  /**
   * First day of the month
   * @format date
   */
  month: string;
  /** Revenue to be recognized in this month */
  revenueToBeRecognized: number;
  /** Whether this is a forecasted value or user-entered */
  isForecast: boolean;
  /** Whether this month is the warranty period end month */
  isWarrantyEndMonth: boolean;
  /** Cumulative recognized revenue up to this month (null for unfilled months) */
  cumulativeRecognizedRevenue?: number | null;
  /** Percentage of target recognized up to this month (null for unfilled or zero target) */
  recognizedRevenuePercentage?: number | null;
  realizedCosts?: CostBreakdownResponse | null;
  backlogCosts?: CostBreakdownResponse | null;
  /** Cumulative calculated revenue (null for months outside time range) */
  cumulativeCalculatedRevenue?: number | null;
  /** Calculated readiness level percentage (null for months outside time range) */
  calculatedReadinessLevel?: number | null;
  /** Cumulative forecasted costs (null for months outside time range) */
  cumulativeForecastedCosts?: number | null;
  /** Total forecasted costs for the project (null for months outside time range) */
  totalForecastedCosts?: number | null;
}

export interface CostBreakdownResponse {
  /** Total costs */
  total?: number;
  /** Service costs */
  serviceCosts?: number;
  /** Other costs */
  otherCosts?: number;
}

export interface WarrantyPeriodInfoResponse {
  /** Whether warranty period is configured */
  enabled: boolean;
  /**
   * End date of the warranty period
   * @format date
   */
  endDate?: string | null;
  /** Warranty period amount */
  amount?: number | null;
}

export interface ForecastScheduledFeeResponse {
  /**
   * Scheduled fee ID
   * @format uuid
   */
  id: string;
  /** Display name of the scheduled fee */
  name: string;
  /**
   * Scheduled date (first day of month used for column placement)
   * @format date
   */
  date: string;
  /** Fee amount */
  amount: number;
  /** Commercial model */
  commercialModel: "TIME_MATERIALS" | "FIXED_PRICE";
}

export interface CommercialRoleResponse {
  /** @format uuid */
  id: string;
  name: string;
  description: string;
  selfAllocation: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface EmployeeSalary {
  /** @format uuid */
  id?: string;
  salaryAmount: number;
  salaryCurrency: string;
  description?: string | null;
  /** @format date */
  startDate: string;
  /** @format date */
  endDate?: string | null;
  authorName?: string;
  authorAvatar?: string | null;
  /** @format date-time */
  updatedAt?: string;
  /**
   * Reference to the salary type
   * @format uuid
   */
  salaryTypeId?: string | null;
  /** Display name of the salary type */
  salaryTypeName?: string | null;
}

export interface EmployeeSalaryCreateRequest {
  salaryAmount: number;
  salaryCurrency: string;
  description?: string | null;
  /** @format date */
  startDate: string;
  /** @format date */
  endDate?: string | null;
  /** @format uuid */
  authorId: string;
  /**
   * Reference to the salary type
   * @format uuid
   */
  salaryTypeId?: string | null;
}

export interface EmployeeSalaryUpdateRequest {
  salaryAmount: number;
  salaryCurrency: string;
  description?: string | null;
  /** @format date */
  startDate: string;
  /** @format date */
  endDate?: string | null;
  /** @format uuid */
  authorId: string;
  /**
   * Reference to the salary type
   * @format uuid
   */
  salaryTypeId?: string | null;
}

export interface ScheduledFeeBase {
  /**
   * UUID of the project or opportunity this scheduled fee belongs to
   * @format uuid
   * @example "abc12345-e89b-12d3-a456-426614174000"
   */
  projectlikeId?: string;
  /**
   * The commercial model for this scheduled fee:
   * - `TIME_MATERIALS`: Fee associated with time and materials billing, typically for hourly work
   * - `FIXED_PRICE`: Fee for fixed-price milestones or deliverables
   * @example "FIXED_PRICE"
   */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /**
   * Scheduled date for this fee in YYYY-MM-DD format. This is when the fee is planned to be billed or when the milestone is due.
   * @format date
   * @example "2024-03-15"
   */
  date?: string;
  /**
   * Display name for the scheduled fee. Should be concise but descriptive.
   * @example "Milestone 1 - Design Phase"
   */
  name?: string;
  /**
   * Detailed description of what this scheduled fee covers. Useful for invoice line item details.
   * @example "Completion of UX design and wireframes for the customer portal"
   */
  description?: string | null;
  /**
   * Optional reference to an invoice product. Used to categorize the fee for accounting purposes.
   * @format uuid
   * @example "987fcdeb-51a2-3c4d-e5f6-789012345678"
   */
  invoiceProductId?: string | null;
  /**
   * Optional external identifier for integration with external systems. Must be unique within the tenant if provided.
   * @example "EXT-SF-001"
   */
  externalId?: string | null;
  /**
   * Fee amount in the project's currency. Must be a positive number.
   * @example 15000
   */
  amount?: number;
}

export type ScheduledFeeCreateRequest = UtilRequiredKeys<
  ScheduledFeeBase,
  "projectlikeId" | "commercialModel" | "date" | "name" | "amount"
>;

/**
 * Partial update request for a scheduled fee. Include only the fields you want to change.
 * All fields are optional - omitted fields will retain their current values.
 */
export interface ScheduledFeeUpdateRequest {
  /**
   * UUID of the project or opportunity (allows moving the fee to a different project)
   * @format uuid
   * @example "abc12345-e89b-12d3-a456-426614174000"
   */
  projectlikeId?: string;
  /**
   * The commercial model for this scheduled fee:
   * - `TIME_MATERIALS`: Fee associated with time and materials billing
   * - `FIXED_PRICE`: Fee for fixed-price milestones or deliverables
   * @example "FIXED_PRICE"
   */
  commercialModel?: "TIME_MATERIALS" | "FIXED_PRICE";
  /**
   * Scheduled date for this fee in YYYY-MM-DD format
   * @format date
   * @example "2024-03-20"
   */
  date?: string;
  /**
   * Display name for the scheduled fee
   * @example "Milestone 1 - Design Phase (Revised)"
   */
  name?: string;
  /**
   * Detailed description of what this scheduled fee covers
   * @example "Updated scope: UX design, wireframes, and initial prototypes"
   */
  description?: string | null;
  /**
   * Reference to an invoice product for accounting categorization
   * @format uuid
   * @example "987fcdeb-51a2-3c4d-e5f6-789012345678"
   */
  invoiceProductId?: string | null;
  /**
   * External identifier for integration with external systems
   * @example "EXT-SF-001-REV"
   */
  externalId?: string | null;
  /**
   * Fee amount in the project's currency
   * @example 17500
   */
  amount?: number;
}

/** Complete scheduled fee representation including system-managed fields */
export type ScheduledFeeResponse = UtilRequiredKeys<
  ScheduledFeeBase,
  "projectlikeId" | "commercialModel" | "date" | "name" | "amount"
> & {
  /**
   * Unique identifier for the scheduled fee (generated by system)
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id: string;
  /**
   * Reference to the invoice line item when this fee has been added to an invoice.
   * This field is populated automatically when the fee is billed.
   * @format uuid
   * @example "def45678-e89b-12d3-a456-426614174000"
   */
  invoiceOtherItemId?: string | null;
  /**
   * Current billing status of the scheduled fee (system-managed):
   * - `SCHEDULED`: Fee is planned but not yet added to any invoice
   * - `DRAFT`: Fee has been added to a draft invoice
   * - `CREATED`: Fee is on a created invoice (not yet ready for export)
   * - `READY_FOR_EXPORT`: Fee is on an invoice that is ready to be exported to accounting
   * - `EXPORTED`: Fee has been exported to an external accounting system
   * @example "SCHEDULED"
   */
  status: "SCHEDULED" | "DRAFT" | "CREATED" | "READY_FOR_EXPORT" | "EXPORTED";
  /**
   * Reference to the invoice this fee has been added to.
   * Null when status is SCHEDULED, populated when fee is billed.
   * @format uuid
   * @example "inv98765-e89b-12d3-a456-426614174000"
   */
  invoiceId?: string | null;
  /**
   * Timestamp when the scheduled fee was created (ISO 8601 format)
   * @format date-time
   * @example "2024-01-10T09:30:00Z"
   */
  createdAt: string;
  /**
   * Timestamp of the last update to the scheduled fee (ISO 8601 format)
   * @format date-time
   * @example "2024-01-15T14:22:00Z"
   */
  updatedAt: string;
};

/** Response returned when a scheduled fee is successfully deleted */
export interface ScheduledFeeDeleteResponse {
  /**
   * ID of the deleted scheduled fee
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id?: string;
}

/** Invoice other item with pricing and product details */
export interface InvoiceOtherItemResponse {
  /**
   * Unique identifier of the invoice other item
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  id: string;
  /**
   * Invoice this item belongs to
   * @format uuid
   * @example "inv98765-e89b-12d3-a456-426614174000"
   */
  invoiceId: string;
  /**
   * Scheduled fee this item is linked to
   * @format uuid
   * @example "123e4567-e89b-12d3-a456-426614174000"
   */
  scheduledFeeId?: string;
  /**
   * Name of the scheduled fee
   * @example "Milestone 1 - Design Phase"
   */
  name?: string;
  /**
   * Date of the scheduled fee
   * @format date
   * @example "2024-03-15"
   */
  date?: string;
  /**
   * Description of the scheduled fee
   * @example "Completion of UX design and wireframes"
   */
  description?: string;
  /**
   * Discount percentage applied to the scheduled fee
   * @example 10
   */
  discountPercentage?: number;
  /**
   * Original amount of the scheduled fee
   * @example 15000
   */
  originalAmount?: number;
  /**
   * Net total with discount applied to the scheduled fee
   * @example 13500
   */
  netTotalWithDiscount?: number;
  /**
   * Status of the invoice other item
   * @example "APPROVED"
   */
  status:
    | "APPROVED"
    | "EXCLUDED"
    | "DELETED"
    | "NOT_CHECKED"
    | "EXCLUDED_PERMANENTLY";
  /**
   * User who last marked the row checked
   * @format uuid
   * @example "def45678-e89b-12d3-a456-426614174000"
   */
  checkedById?: string;
  /**
   * When the row was last marked checked
   * @format date-time
   * @example "2024-04-10T09:30:00Z"
   */
  checkedAt?: string;
}

/** Fields that can be updated for an invoice other item */
export interface InvoiceOtherItemUpdateRequest {
  /**
   * Name of the scheduled fee
   * @example "Milestone 1 - Design Phase"
   */
  name?: string;
  /**
   * Discount percentage applied to the scheduled fee
   * @example 10
   */
  discountPercentage?: number;
  /**
   * Net total with discount applied to the scheduled fee
   * @example 13500
   */
  netTotalWithDiscount?: number;
  /**
   * Status of the invoice other item
   * @example "APPROVED"
   */
  status?:
    | "APPROVED"
    | "EXCLUDED"
    | "DELETED"
    | "NOT_CHECKED"
    | "EXCLUDED_PERMANENTLY";
  /**
   * User who last marked the row checked. Set to null to clear the checked status.
   * @format uuid
   * @example "def45678-e89b-12d3-a456-426614174000"
   */
  checkedById?: string | null;
}

export interface ScimError {
  detail: string;
  status: string;
  schemas: "urn:ietf:params:scim:api:messages:2.0:Error"[];
  scimType?:
    | "invalidSyntax"
    | "invalidFilter"
    | "invalidPath"
    | "invalidValue"
    | "noTarget"
    | "tooMany"
    | "mutability"
    | "sensitive"
    | "uniqueness";
}

export interface Meta {
  resourceType: "Users" | "Group";
  created: string;
  lastModified: string;
}

export interface GroupBase {
  schemas: (
    | "urn:ietf:params:scim:schemas:core:2.0:Group"
    | "urn:ietf:params:scim:schemas:extension:agileday:1.0:Group"
  )[];
  displayName: string;
  externalId?: string;
  "urn:ietf:params:scim:schemas:extension:agileday:1.0:Group"?: {
    /** @default "team" */
    groupType?: "company" | "business_unit" | "team";
    description?: string;
  };
  members?: {
    /** @format uuid */
    value?: string;
    display?: string;
  }[];
}

export type GroupCreateRequest = GroupBase & {
  resourceType?: "Group";
};

export type GroupResponse = GroupBase & {
  /** @format uuid */
  id?: string;
  meta?: Meta;
};

export interface GroupListResponse {
  totalResults?: number;
  itemsPerPage?: number;
  startIndex?: number;
  schemas?: "urn:ietf:params:scim:api:messages:2.0:ListResponse"[];
  Resources?: GroupResponse[];
}

/** Patch operations are supported for displayName, externalId and description */
export interface GroupPatchRequest {
  schemas?: "urn:ietf:params:scim:api:messages:2.0:PatchOp"[];
  Operations?: {
    /** Currently only replace and add are supported */
    op: "replace" | "add" | "remove";
    path?: string;
    value:
      | string
      | object
      | {
          /** @format uuid */
          value?: string;
        }[];
  }[];
}

export interface UserBase {
  schemas: (
    | "urn:ietf:params:scim:schemas:core:2.0:User"
    | "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"
    | "urn:ietf:params:scim:schemas:extension:agileday:1.0:User"
  )[];
  externalId: string;
  userName?: string;
  name: {
    givenName?: string;
    familyName?: string;
    /** Read only. Format is "givenName familyName" */
    formatted?: string;
  };
  title?: string;
  salutation?: string;
  /** @default "employee" */
  userType?: "employee" | "subcontractor" | "recruit";
  "urn:ietf:params:scim:schemas:extension:enterprise:2.0:User"?: {
    manager?: {
      /** @format uuid */
      value?: string;
      displayName?: string;
    };
  };
  "urn:ietf:params:scim:schemas:extension:agileday:1.0:User"?: {
    /** @default "sso" */
    loginType?: "sso" | "password";
    /** Date when the user started working for the company */
    startDate?: string;
    /** Date when the user stopped working for the company */
    endDate?: string;
    /** Company name. By changing this value the user will be assigned to a different company. */
    company?: string;
    /** Business unit name. By changing this value the user will be assigned to a different business unit. */
    businessUnit?: string;
    /** Primary team name. By changing this value the user will be assigned to a different primary team. */
    primaryTeam?: string;
    /**
     * 2 character country code. User country can be changed both by updating country code or country name. Country code takes precedence over country name if both are provided..
     * @example "FI"
     */
    country?: string;
    /**
     * Country name. User country can be changed both by updating country code or country name. Country code takes precedence over country name if both are provided..
     * @example "Finland"
     */
    countryName?: string;
    /** Office name */
    office?: string;
  };
  emails: {
    value: string;
    primary: boolean;
    /** Currently only work is supported */
    type: "work" | "personal" | "other";
  }[];
  roles?: {
    /** @default "employee" */
    value:
      | "administrator"
      | "hr_admin"
      | "staffing_admin"
      | "project_admin"
      | "sales_admin"
      | "employee"
      | "limited_employee"
      | "subcontractor_manager"
      | "subcontractor"
      | "recruit";
    type?: string;
    primary: boolean;
  }[];
  phoneNumbers?: {
    value: string;
    primary: boolean;
    /** Currently only work is supported */
    type: "work" | "personal" | "nmobile" | "other";
  }[];
}

export type UserFull = UserBase & {
  active?: boolean;
};

export type UserResponse = UserBase & {
  /** @format uuid */
  id?: string;
  active?: boolean;
  meta?: Meta;
};

export interface UserListResponse {
  totalResults?: number;
  itemsPerPage?: number;
  startIndex?: number;
  schemas?: "urn:ietf:params:scim:api:messages:2.0:ListResponse"[];
  Resources?: UserResponse[];
}

export type UserCreateRequest = UtilRequiredKeys<
  UserBase,
  "userName" | "emails"
> & {
  active?: boolean | string;
};

export type UserPutRequest = UtilRequiredKeys<
  UserBase,
  "userName" | "emails"
> & {
  active?: boolean | string;
};

export interface UserPatchRequest {
  schemas?: "urn:ietf:params:scim:api:messages:2.0:PatchOp"[];
  Operations?: {
    /** Currently only replace and add are supported */
    op: "replace" | "add" | "remove";
    path?: string;
    value: string | boolean | object;
  }[];
}

/** A seniority record */
export interface Seniority {
  /**
   * Unique identifier
   * @format uuid
   */
  id: string;
  /** Display name (e.g. "Senior", "Architect") */
  name: string;
  /** Optional human-readable description */
  description: string | null;
  /**
   * Hierarchical ordering value. Unique across the tenant. Lower
   * numbers represent earlier-career levels by convention, but the
   * value itself is opaque — clients should sort by it rather than
   * interpret it.
   */
  level: number;
  /**
   * When the seniority was created
   * @format date-time
   */
  createdAt: string;
  /**
   * When the seniority was last modified
   * @format date-time
   */
  updatedAt: string;
}

/** A paginated list of seniorities */
export interface SeniorityListResponse {
  seniorities: Seniority[];
  /** Total number of seniorities (unpaginated) */
  count: number;
  /** Offset used for pagination */
  offset: number;
  /** Page size used for pagination */
  limit: number;
}

/** Request body for creating a seniority */
export interface SeniorityCreateRequest {
  /**
   * Display name. Need not be unique.
   * @minLength 1
   * @maxLength 255
   */
  name: string;
  /**
   * Optional human-readable description
   * @maxLength 1024
   */
  description?: string | null;
  /**
   * Hierarchical ordering value. Must be unique across all seniorities
   * in the tenant.
   */
  level: number;
}

/**
 * Request body for updating a seniority. Only provided fields are updated.
 * `description` follows tri-state PATCH semantics: omitted keeps the
 * existing value, `null` clears it, a string sets it.
 */
export interface SeniorityUpdateRequest {
  /**
   * Display name
   * @minLength 1
   * @maxLength 255
   */
  name?: string;
  /**
   * Optional human-readable description
   * @maxLength 1024
   */
  description?: string | null;
  /** Reorder this seniority. Must remain unique across the tenant. */
  level?: number;
}

export interface SeniorityErrorResponse {
  /** Human-readable error message */
  message: string;
}

export interface SkillCreateRequest {
  externalId?: string;
  name?: string;
  description?: string;
  category?: string;
  /** Optional translations for the skill in different languages */
  translations?: SkillTranslationRequest[];
}

export interface SkillResponse {
  /** @format uuid */
  id?: string;
  externalId?: string;
  name?: string;
  description?: string;
  category?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface SkillTranslationRequest {
  /**
   * Language (e.g., en, fi)
   * @example "en"
   */
  language: string;
  /**
   * Translated skill name
   * @example "Programming"
   */
  name: string;
  /**
   * Translated skill description
   * @example "Software development and programming skills"
   */
  description?: string;
}

export interface SkillTranslationResponse {
  /**
   * Translation ID
   * @format uuid
   */
  id?: string;
  /**
   * ID of the skill being translated
   * @format uuid
   */
  skillId?: string;
  /**
   * Language code (e.g., en, fi)
   * @example "en"
   */
  language?: string;
  /**
   * Translated skill name
   * @example "Programming"
   */
  name?: string;
  /**
   * Translated skill description
   * @example "Software development and programming skills"
   */
  description?: string;
  /**
   * Creation timestamp
   * @format date-time
   */
  createdAt?: string;
  /**
   * Last update timestamp
   * @format date-time
   */
  updatedAt?: string;
}

/** Task budget values to create or update. */
export interface TaskBudgetUpsertRequest {
  /**
   * Planned hours for the task budget.
   * @format float
   */
  plannedHours: number;
}

/** Budget metadata and planned hours for a single task in a project. */
export interface TaskBudget {
  /**
   * Task budget ID.
   * @format uuid
   */
  id: string;
  /**
   * Project ID that owns the task budget.
   * @format uuid
   */
  projectlikeId: string;
  /**
   * Task ID the budget is associated with.
   * @format uuid
   */
  taskId: string;
  /**
   * Planned hours for the task budget.
   * @format float
   */
  plannedHours?: number | null;
  /**
   * Timestamp when the task budget was created.
   * @format date-time
   */
  createdAt: string;
  /**
   * Timestamp when the task budget was last updated.
   * @format date-time
   */
  updatedAt: string;
}

export interface Team {
  /** Team ID */
  id?: string;
  /** Team external ID */
  externalId?: string;
  /** Team description */
  description?: string;
  /** Team type */
  type?: "BUSINESS_UNIT" | "TEAM" | "COMPANY";
  /** Team name */
  name?: string;
  /** The date from which this team became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this team was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the team is currently active. */
  endDate?: string;
  /** Team created at timestamp */
  createdAt?: string;
  /** Team updated at timestamp */
  updatedAt?: string;
  /** Team address ID */
  addressId?: string;
  /** Team lead ID */
  leadId?: string;
  primaryTeamMembers?: {
    /** Employee ID */
    id?: string;
  }[];
  teamMembersConnection?: {
    /** Employee ID */
    id?: string;
  }[];
  teamOfferingsConnection?: {
    /** Employee ID */
    id?: string;
  }[];
}

export interface TeamCreate {
  /** Team external ID */
  externalId?: string;
  /** Team name */
  name?: string;
  /** Team description */
  description?: string;
  /** The date from which this team became or will become active. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable. */
  startDate?: string;
  /** The date on which this team was or will be deactivated. String in ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the team is currently active. */
  endDate?: string;
  /** @example [{"relationship":"lead","id":"123e4567-e89b-12d3-a456-426614174000","idField":"id","overwrite":true,"ignoreMissing":true},{"relationship":"teamOffering","ids":["123e4567-e89b-12d3-a456-426614174000","456e4567-e89b-12d3-a456-426614174001"],"idField":"id","overwrite":true,"ignoreMissing":true}] */
  relationships?: (RelationshipCreateData & {
    /** The type of relationship to create */
    relationship?: "address" | "lead" | "teamMember" | "teamOffering";
  })[];
}

export interface TeamResponse {
  /** @format uuid */
  id: string;
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  description?: string;
  /**
   * The date from which this team became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this team was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the team is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this team
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
  /** Managers assigned to this team */
  managers?: EmbeddedManagerResponse[];
}

export interface TeamCreateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name: string;
  description?: string;
  /**
   * The date from which this team became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this team was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the team is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this team
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
}

export interface TeamUpdateRequest {
  /** External identifier for integration purposes */
  externalId?: string;
  name?: string;
  description?: string;
  /**
   * The date from which this team became or will become active. ISO 8601 date format (YYYY-MM-DD), e.g. `2024-01-01`. Null or omitted if not applicable.
   * @format date
   */
  startDate?: string;
  /**
   * The date on which this team was or will be deactivated. ISO 8601 date format (YYYY-MM-DD), e.g. `2025-12-31`. Null or omitted means the team is currently active.
   * @format date
   */
  endDate?: string;
  /** @format uuid */
  addressId?: string;
  /**
   * ID of the employee who leads this team
   * @format uuid
   */
  leadId?: string;
  /**
   * ID of the parent organization unit
   * @format uuid
   */
  parentId?: string;
}

export type TimeEntryPostRequest = {
  /** Time entry external id */
  externalId?: string;
  /**
   * Date for the time entry in YYYY-MM-DD format
   * @format date
   */
  date: string;
  /** Note for the time entry */
  description?: string;
  /**
   * Task id
   * @format uuid
   */
  taskId?: string;
  /** Task external id */
  taskExternalId?: string;
  /** Task row number to identify the task if there are multiple entries for same task in the same day (used for sorting) */
  taskRowNumber?: number;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /** Inserted minutes */
  minutes: number;
  /** Status of the time entry */
  status: "NEW" | "SUBMITTED" | "SAVED" | "CHANGE_REQUESTED" | "APPROVED";
};

export interface TimeEntryPatchRequest {
  /**
   * Time entry id
   * @format uuid
   */
  id: string;
  /** Time entry external id */
  externalId?: string;
  /** Note for the time entry */
  description?: string;
  /**
   * Task id
   * @format uuid
   */
  taskId?: string;
  /** Task external id */
  taskExternalId?: string;
  /** Task row number to identify the task if there are multiple entries for same task in the same day (used for sorting) */
  taskRowNumber?: number;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /** Inserted minutes */
  minutes?: number;
  /** Status of the time entry */
  status?:
    | "NEW"
    | "SUBMITTED"
    | "SAVED"
    | "CHANGE_REQUESTED"
    | "APPROVED"
    | "DELETED";
}

/**
 * The ID of the organization
 * @format uuid
 */
export type OrganizationId = string;

/**
 * The time of day to freeze the time card (full hours only, e.g., 00:00, 01:00, 23:00)
 * @pattern ^([0-1]?[0-9]|2[0-3]):00$
 */
export type FreezeTime = string;

/** The timezone of the time card (IANA timezone format) */
export type FreezeTimezone = string;

/**
 * The duration in hours when the time card is unfreezed
 * @min 1
 * @max 168
 */
export type UnfreezeDurationHrs = number;

/** @example {"accessRole":null,"externalProjectPermission":"ANYONE","internalProjectPermission":"ANYONE","absencePermission":"ANYONE"} */
export interface TimeReportingPermissionEntry {
  /**
   * The ID of the permission entry (only in responses, auto-generated)
   * @format uuid
   */
  id?: string;
  /**
   * The access role this permission applies to.
   *
   * - **NULL**: Global default permission that applies to all employees who don't have a role-specific permission. At least one entry with NULL accessRole must exist.
   * - **Non-null**: Role-specific permission that applies only to employees with this access role. Role-specific permissions take precedence over global permissions.
   *
   * When checking permissions, the system first looks for a role-specific permission matching the employee's access role. If none exists, it falls back to the global permission (accessRole = null).
   */
  accessRole?: string | null;
  /** Permission level for external projects. Must be set for all permission entries. */
  externalProjectPermission: TimeReportingPermissionEnum | null;
  /** Permission level for internal projects. Must be set for all permission entries. */
  internalProjectPermission: TimeReportingPermissionEnum | null;
  /** Permission level for absence projects. Must be set for all permission entries. */
  absencePermission: TimeReportingPermissionEnum | null;
}

export interface TimeReportingSettingsBase {
  /** The ID of the organization */
  organizationId?: OrganizationId;
  /** The default state of the time card when the time card is empty */
  emptyTimeCardDefaultState?: EmptyTimeCardDefaultState;
  /** The day to freeze the time card. Valid range depends on freezeInterval. */
  freezeDayOfMonth?: number;
  /** The interval to freeze the time card (month or week) */
  freezeInterval?: FreezeInterval;
  /** The time of day to freeze the time card (full hours only, e.g., 00:00, 01:00, 23:00) */
  freezeTime?: FreezeTime;
  /** The timezone of the time card (IANA timezone format) */
  freezeTimezone?: FreezeTimezone;
  /** The duration in hours when the time card is unfreezed */
  unfreezeDurationHrs?: UnfreezeDurationHrs;
  /**
   * Array of permission entries defining who can report time to different project types.
   *
   * **Structure:**
   * - Must contain at least one entry with `accessRole: null` (global default)
   * - Can contain multiple entries with specific `accessRole` values for role-based permissions
   * - All entries must have all three permission fields set (externalProjectPermission, internalProjectPermission, absencePermission)
   *
   * **Permission Resolution:**
   * When checking if an employee can report time:
   * 1. If the project has a `timeReportingPermissionOverride` set, that takes highest priority
   * 2. Otherwise, look for a permission entry matching the employee's access role
   * 3. If no role-specific permission exists, use the global permission (accessRole = null)
   *
   * **Example Configuration:**
   * ```json
   * [
   *   {
   *     "accessRole": null,
   *     "externalProjectPermission": "ANYONE",
   *     "internalProjectPermission": "ANYONE",
   *     "absencePermission": "ANYONE"
   *   },
   *   {
   *     "accessRole": "subcontractor",
   *     "externalProjectPermission": "ONLY_CONTRACTED",
   *     "internalProjectPermission": "NO_ONE",
   *     "absencePermission": "ANYONE"
   *   }
   * ]
   * ```
   *
   * This configuration means:
   * - Managers can report to any project type (role-specific permission)
   * - All other employees can only report to external projects if they are contracted (global permission)
   * - All employees can report to internal projects and absences (global permission)
   */
  permissions?: TimeReportingPermissionEntry[];
}

export type TimeReportingSettingsResponse = TimeReportingSettingsBase & {
  /**
   * The ID of the time reporting settings
   * @format uuid
   */
  id: string;
  /**
   * The date and time the time reporting settings were created
   * @format date-time
   */
  createdAt: string;
  /**
   * The date and time the time reporting settings were last updated
   * @format date-time
   */
  updatedAt: string;
};

export type TimeReportingSettingsCreateRequest = TimeReportingSettingsBase &
  object;

export type TimeReportingSettingsUpdateRequest = TimeReportingSettingsBase;

export interface TimeReportingResponse {
  /** Actual minutes */
  actualMinutes?: number;
  /**
   * Actual hours
   * @format double
   */
  actualHours?: number;
  /**
   * Actual days
   * @format double
   */
  actualDays?: number;
  /** Allocated minutes */
  allocatedMinutes?: number;
  /**
   * Allocated hours
   * @format double
   */
  allocatedHours?: number;
  /**
   * Allocated days
   * @format double
   */
  allocatedDays?: number;
  /** Billable */
  billable?: boolean;
  /**
   * Buy rate from the candidate row for the employee on the opening
   * @format double
   */
  buyRate?: number;
  /**
   * Sell rate from the candidate row for the employee on the opening
   * @format double
   */
  sellRate?: number;
  /** Customer name */
  customerName?: string;
  /** Customer external id */
  customerExternalId?: string;
  /**
   * Customer id
   * @format uuid
   */
  customerId?: string;
  /** Customer Business Id */
  customerBusinessId?: string;
  /** Customer Financial Id */
  customerFinancialId?: string;
  /**
   * Date for the time entry in YYYY-MM-DD format
   * @format date
   */
  date: string;
  /** Deviation minutes */
  deviationMinutes?: number;
  /**
   * Deviation hours
   * @format double
   */
  deviationHours?: number;
  /**
   * Deviation days
   * @format double
   */
  deviationDays?: number;
  /** Employee name */
  employeeName?: string;
  /** Employee email */
  employeeEmail?: string;
  /** Employee external id */
  employeeExternalId?: string;
  /**
   * Employee id
   * @format uuid
   */
  employeeId: string;
  /** Employee primary team name */
  employeePrimaryTeam?: string;
  /** Employee primary team external id */
  employeePrimaryTeamExternalId?: string;
  /**
   * Employee primary team id
   * @format uuid
   */
  employeePrimaryTeamId?: string;
  /** Employee business unit name */
  employeeBusinessUnit?: string;
  /** Employee business unit external id */
  employeeBusinessUnitExternalId?: string;
  /**
   * Employee business unit id
   * @format uuid
   */
  employeeBusinessUnitId?: string;
  /** Employee company name */
  employeeCompany?: string;
  /** Employee company external id */
  employeeCompanyExternalId?: string;
  /**
   * Employee company id
   * @format uuid
   */
  employeeCompanyId?: string;
  /** Employee country */
  employeeCountry?: string;
  /** Entry type */
  entryType?: string;
  /** Note for the time entry */
  note?: string;
  /** Opening name */
  openingName?: string;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /** Project commercial model */
  projectCommercialModel?: "Fixed price" | "Time & Material";
  /** Project type */
  projectType?: "External" | "Internal" | "Absence";
  /** Project subtype */
  projectSubtype?: string;
  /** Project name */
  projectName?: string;
  /**
   * Project id
   * @format uuid
   */
  projectId: string;
  /** Project external id */
  projectExternalId: string;
  /** Project task */
  projectTask?: string;
  /**
   * Opening hourly price
   * @format double
   */
  openingHourlyPrice?: number;
  /**
   * Opening based revenue
   * @format double
   */
  openingBasedRevenue?: number;
  /** Opening currency */
  openingCurrency?: string;
  /**
   * Standard cost rate
   * @format double
   */
  standardCostRate?: number;
  /**
   * Standard costs
   * @format double
   */
  standardCosts?: number;
  /** Standard cost currency */
  standardCostCurrency?: string;
  /** Status of the time entry */
  status?: "Submitted" | "Saved";
  /**
   * Task hourly price
   * @format double
   */
  taskHourlyPrice?: number;
  /**
   * Task based revenue
   * @format double
   */
  taskBasedRevenue?: number;
  /** Task currency */
  taskCurrency?: string;
  /**
   * Task id
   * @format uuid
   */
  taskId?: string;
  /** Task external id */
  taskExternalId?: string;
  /**
   * Time entry id
   * @format uuid
   */
  timeEntryId: string;
  /** Time entry external id */
  timeEntryExternalId?: string;
}

export interface TimeReporting {
  /** Customer name */
  customerName?: string;
  /** Customer external id */
  customerExternalId?: string;
  /**
   * Customer id
   * @format uuid
   */
  customerId?: string;
  /** Project type */
  projectType?: string;
  /** Project subtype */
  projectSubtype?: string;
  /** Project name */
  projectName?: string;
  /**
   * Project id
   * @format uuid
   */
  projectId?: string;
  /** Project external id */
  projectExternalId?: string;
  /** Project task */
  projectTask?: string;
  /** Entry type */
  entryType?: string;
  /** Opening name */
  OpeningName?: string;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  /**
   * Date for the time entry in YYYY-MM-DD format
   * @format date
   */
  date?: string;
  /** Employee name */
  employeeName?: string;
  /** Employee email */
  employeeEmail?: string;
  /** Employee external id */
  employeeExternalId?: string;
  /**
   * Employee id
   * @format uuid
   */
  employeeId?: string;
  /** Billable */
  billable?: boolean;
  /** Actual minutes */
  actualMinutes?: number;
  /** Actual hours */
  actualHours?: number;
  /** Actual days */
  actualDays?: number;
  /** Allocated minutes */
  allocatedMinutes?: number;
  /** Allocated hours */
  allocatedHours?: number;
  /** Allocated days */
  allocatedDays?: number;
  /** Deviation minutes */
  deviationMinutes?: number;
  /** Deviation hours */
  deviationHours?: number;
  /** Deviation days */
  deviationDays?: number;
  /** Note for the time entry */
  note?: string;
  /** Status of the time entry */
  status?: "Submitted" | "Saved";
  /** Opening hourly price */
  openingHourlyPrice?: number;
  /** Opening based revenue */
  openingBasedRevenue?: number;
  /** Opening currency */
  openingCurrency?: string;
  /** Task hourly price */
  taskHourlyPrice?: number;
  /** Task based revenue */
  taskBasedRevenue?: number;
  /** Task currency */
  taskCurrency?: string;
  /** Standard cost rate */
  standardCostRate?: number;
  /** Standard costs */
  standardCosts?: number;
  /** Standard cost currency */
  standardCostCurrency?: string;
  /**
   * Buy rate from the candidate row for the employee on the opening
   * @format double
   */
  buyRate?: number;
  /**
   * Sell rate from the candidate row for the employee on the opening
   * @format double
   */
  sellRate?: number;
  /** Employee primary team name */
  employeePrimaryTeam?: string;
  /** Employee primary team external id */
  employeePrimaryTeamExternalId?: string;
  /**
   * Employee primary team id
   * @format uuid
   */
  employeePrimaryTeamId?: string;
  /** Employee business unit name */
  employeeBusinessUnit?: string;
  /** Employee business unit external id */
  employeeBusinessUnitExternalId?: string;
  /**
   * Employee business unit id
   * @format uuid
   */
  employeeBusinessUnitId?: string;
  /** Employee company name */
  employeeCompany?: string;
  /** Employee company external id */
  employeeCompanyExternalId?: string;
  /**
   * Employee company id
   * @format uuid
   */
  employeeCompanyId?: string;
  /** Employee country */
  employeeCountry?: string;
  /** Project commercial model */
  projectCommercialModel?: string;
  /**
   * Task id
   * @format uuid
   */
  taskId?: string;
  /** Task external id */
  taskExternalId?: string;
  /**
   * Time entry id
   * @format uuid
   */
  timeEntryId?: string;
  /** Time entry external id */
  timeEntryExternalId?: string;
  /** Customer Business Id */
  customerBusinessId?: string;
  /** Customer Financial Id */
  customerFinancialId?: string;
}

export interface TimecardHour {
  /**
   * Hour entry id
   * @format uuid
   */
  id: string;
  /**
   * Date for the hour entry
   * @format date
   */
  date: string;
  /** Minutes worked */
  minutes: number;
  /** Timesheet status */
  status: TimecardStatus;
  /**
   * Reference to the timesheet this entry belongs to
   * @format uuid
   */
  timeCardId: string;
  /** The optional description on the hour entry */
  description?: string | null;
  /**
   * Created at in ISO 8601 format
   * @format string
   */
  createdAt: string;
  /**
   * Updated at in ISO 8601 format
   * @format string
   */
  updatedAt: string;
}

export interface AllocatedHour {
  /**
   * Date for the allocated hour
   * @format date
   */
  date: string;
  /** Minutes allocated */
  minutes: number;
}

export interface TimecardRow {
  /**
   * Employee id
   * @format uuid
   */
  employeeId: string;
  /**
   * Project or opening id
   * @format uuid
   */
  projectlikeId: string;
  projectlike: Projectlike;
  /** Task id */
  taskId: string;
  task: Task;
  /**
   * Opening id
   * @format uuid
   */
  openingId?: string;
  opening?: Reservation;
  /**
   * Week date in YYYY-MM-DD format
   * @format date
   */
  week: string;
  /** Array of daily hours for the opening or project task. */
  hours: TimecardHour[];
  /** Array of allocated hours for the opening or project task. */
  allocatedHours?: AllocatedHour[];
  /** Timesheet status */
  status: TimecardStatus;
  /** Status order for sorting */
  order: number;
  /**
   * Task row id
   * @format uuid
   */
  id: string;
  /**
   * Reference to the timesheet this entry belongs to
   * @format uuid
   */
  timeCardId?: string;
  /**
   * Created at in ISO 8601 format
   * @format string
   */
  createdAt?: string;
  /**
   * Updated at in ISO 8601 format
   * @format string
   */
  updatedAt?: string;
}

export type TimecardRowWithProjectPermissions = TimecardRow & {
  projectPermission?: TimeReportingLimitation;
  /** True when hours exist for this row in a different month's timecard (split-week protection). When true, the row's task should not be editable. */
  hasHoursInOtherMonth?: boolean;
};

export interface Projectlike {
  /**
   * Project or opening id
   * @format uuid
   */
  id: string;
  /** Project or opening name */
  name: string;
  /**
   * Customer id
   * @format uuid
   */
  customerId?: string;
  customer?: Customer;
  reservation?: Reservation;
  /** Project or opening type */
  type: "INTERNAL" | "EXTERNAL" | "OPPORTUNITY" | "ABSENCE" | "IDLE";
}

export interface Reservation {
  /**
   * Reservation id
   * @format uuid
   */
  id: string;
  /** Reservation description */
  description: string;
  /** Allocation for the week */
  allocationThisWeek: number;
  role?: Role;
}

export interface Role {
  /**
   * Role id
   * @format uuid
   */
  id: string;
  /** Role name */
  name: string;
}

export interface Customer {
  /**
   * Customer id
   * @format uuid
   */
  id: string;
  /** Customer name */
  name: string;
}

export interface Task {
  /**
   * Task id
   * @format uuid
   */
  id: string;
  /** Task name */
  name: string;
  /** Task description */
  description?: string;
  /**
   * Projectlike id
   * @format uuid
   */
  projectlikeId?: string;
  /** Whether the task is billable */
  billable: boolean;
  /** Whether the task is active */
  active: boolean;
  /** Whether the task is a default template */
  defaultTemplate: boolean;
}

export type TimeReportingLimitation = {
  /** Time reporting permission mode for this project */
  permission?: TimeReportingPermissionEnum;
  /**
   * Earliest date the employee can report time (inclusive)
   * @format date
   */
  minDate?: string;
  /**
   * Latest date the employee can report time (inclusive for ANYONE/ONLY_CONTRACTED, exclusive for ONLY_CONTRACTED_WITH_ALLOCATION)
   * @format date
   */
  maxDate?: string;
  /** Whether the employee has a contract/reservation for this project */
  isContracted?: boolean;
} | null;

export interface PublicHoliday {
  /**
   * The date of the holiday
   * @format date
   */
  date: string;
  /** Holiday name/reference */
  name: string;
}

export interface WeekFreezeInfo {
  /**
   * Week date in YYYY-MM-DD format (Monday of the week)
   * @format date
   */
  week: string;
  /**
   * Date and time when this specific week freezes based on organization freeze settings. Returned in UTC timezone (ISO 8601 format).
   * @format datetime
   */
  freezesAt?: string | null;
}

export interface WonLostReasonCreateRequest {
  externalId?: string | null;
  name: string;
  description?: string | null;
}

export interface WonLostReasonUpdateRequest {
  externalId?: string | null;
  name?: string;
  description?: string | null;
}

export interface WonLostReasonResponse {
  /** @format uuid */
  id: string;
  externalId?: string | null;
  name: string;
  description?: string | null;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface AvailableHoliday {
  /** Holiday identifier/name in English (e.g., "Christmas Eve", "New Year's Day") */
  reference: string;
  /** Localized holiday name in the country's language */
  description: string;
  /** The type of authority recognizing this holiday */
  authority: HolidayAuthority;
  /** Whether this holiday is typically a day off */
  dayOff: boolean;
  /**
   * Example date for this holiday in the requested year
   * @format date
   */
  sampleDate: string;
  /** Whether this holiday is currently enabled for flex calculations */
  enabled: boolean;
}

export interface CountryHolidaySetting {
  /** @format uuid */
  id: string;
  /** ISO 3166-1 alpha-2 country code */
  countryId: string;
  /** Holiday identifier */
  holidayReference: string;
  /** Whether this holiday is enabled */
  enabled: boolean;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface CountryHolidaySettingsResponse {
  data: CountryHolidaySetting[];
  total: number;
}

export interface BatchUpdateHolidaySettingsRequest {
  /** @minItems 1 */
  settings: HolidaySettingItem[];
}

export interface HolidaySettingItem {
  /** Holiday reference identifier */
  holidayReference: string;
  /** Whether to enable or disable this holiday */
  enabled: boolean;
}

export interface UpdateHolidaySettingRequest {
  /** Whether to enable or disable this holiday */
  enabled: boolean;
}

export interface WorkPatternHoliday {
  /** @format uuid */
  id: string;
  /** ISO 3166-1 alpha-2 country code */
  countryId: string;
  /** @format date */
  date: string;
  /** Name of the work pattern holiday */
  name: string;
  /** @format date-time */
  createdAt: string;
  /** @format date-time */
  updatedAt: string;
}

export interface WorkPatternHolidaysResponse {
  data: WorkPatternHoliday[];
  total: number;
}

export interface CreateWorkPatternHolidayRequest {
  /** @format date */
  date: string;
  /**
   * Name of the work pattern holiday
   * @minLength 1
   * @maxLength 255
   */
  name: string;
}

export interface UpdateWorkPatternHolidayRequest {
  /** @format date */
  date?: string;
  /**
   * Name of the work pattern holiday
   * @minLength 1
   * @maxLength 255
   */
  name?: string;
}

import type {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  HeadersDefaults,
  ResponseType,
} from "axios";
import axios from "axios";

export type QueryParamsType = Record<string | number, any>;

export interface FullRequestParams
  extends Omit<AxiosRequestConfig, "data" | "params" | "url" | "responseType"> {
  /** set parameter to `true` for call `securityWorker` for this request */
  secure?: boolean;
  /** request path */
  path: string;
  /** content type of request body */
  type?: ContentType;
  /** query params */
  query?: QueryParamsType;
  /** format of response (i.e. response.json() -> format: "json") */
  format?: ResponseType;
  /** request body */
  body?: unknown;
}

export type RequestParams = Omit<
  FullRequestParams,
  "body" | "method" | "query" | "path"
>;

export interface ApiConfig<SecurityDataType = unknown>
  extends Omit<AxiosRequestConfig, "data" | "cancelToken"> {
  securityWorker?: (
    securityData: SecurityDataType | null,
  ) => Promise<AxiosRequestConfig | void> | AxiosRequestConfig | void;
  secure?: boolean;
  format?: ResponseType;
}

export enum ContentType {
  Json = "application/json",
  JsonApi = "application/vnd.api+json",
  FormData = "multipart/form-data",
  UrlEncoded = "application/x-www-form-urlencoded",
  Text = "text/plain",
}

export class HttpClient<SecurityDataType = unknown> {
  public instance: AxiosInstance;
  private securityData: SecurityDataType | null = null;
  private securityWorker?: ApiConfig<SecurityDataType>["securityWorker"];
  private secure?: boolean;
  private format?: ResponseType;

  constructor({
    securityWorker,
    secure,
    format,
    ...axiosConfig
  }: ApiConfig<SecurityDataType> = {}) {
    this.instance = axios.create({
      ...axiosConfig,
      baseURL: axiosConfig.baseURL || "{basePath}",
    });
    this.secure = secure;
    this.format = format;
    this.securityWorker = securityWorker;
  }

  public setSecurityData = (data: SecurityDataType | null) => {
    this.securityData = data;
  };

  protected mergeRequestParams(
    params1: AxiosRequestConfig,
    params2?: AxiosRequestConfig,
  ): AxiosRequestConfig {
    const method = params1.method || (params2 && params2.method);

    return {
      ...this.instance.defaults,
      ...params1,
      ...(params2 || {}),
      headers: {
        ...((method &&
          this.instance.defaults.headers[
            method.toLowerCase() as keyof HeadersDefaults
          ]) ||
          {}),
        ...(params1.headers || {}),
        ...((params2 && params2.headers) || {}),
      },
    };
  }

  protected stringifyFormItem(formItem: unknown) {
    if (typeof formItem === "object" && formItem !== null) {
      return JSON.stringify(formItem);
    } else {
      return `${formItem}`;
    }
  }

  protected createFormData(input: Record<string, unknown>): FormData {
    if (input instanceof FormData) {
      return input;
    }
    return Object.keys(input || {}).reduce((formData, key) => {
      const property = input[key];
      const propertyContent: any[] =
        property instanceof Array ? property : [property];

      for (const formItem of propertyContent) {
        const isFileType = formItem instanceof Blob || formItem instanceof File;
        formData.append(
          key,
          isFileType ? formItem : this.stringifyFormItem(formItem),
        );
      }

      return formData;
    }, new FormData());
  }

  public request = async <T = any, _E = any>({
    secure,
    path,
    type,
    query,
    format,
    body,
    ...params
  }: FullRequestParams): Promise<AxiosResponse<T>> => {
    const secureParams =
      ((typeof secure === "boolean" ? secure : this.secure) &&
        this.securityWorker &&
        (await this.securityWorker(this.securityData))) ||
      {};
    const requestParams = this.mergeRequestParams(params, secureParams);
    const responseFormat = format || this.format || undefined;

    if (
      type === ContentType.FormData &&
      body &&
      body !== null &&
      typeof body === "object"
    ) {
      body = this.createFormData(body as Record<string, unknown>);
    }

    if (
      type === ContentType.Text &&
      body &&
      body !== null &&
      typeof body !== "string"
    ) {
      body = JSON.stringify(body);
    }

    return this.instance.request({
      ...requestParams,
      headers: {
        ...(requestParams.headers || {}),
        ...(type ? { "Content-Type": type } : {}),
      },
      params: query,
      responseType: responseFormat,
      data: body,
      url: path,
    });
  };
}

/**
 * @title Agileday API
 * @version 1.0.0
 * @baseUrl {basePath}
 *
 * ### **The AI Operating platform for Professional Services**
 * [Agileday](https://www.agileday.com) is a professional services automation (PSA) platform that connects talent, allocations, timesheets, and project financials for services firms with 50–10,000 employees. We help professional service firms maximize utilization, improve employee experience, and scale their business through data-driven transparency.
 *
 * ---
 *
 * ### **API Overview**
 * The **Agileday Public API** enables you to build custom integrations, automate workflows, and synchronize data between your existing tech stack and the Agileday platform.
 *
 * * **OpenAPI Specification:** Download or view the raw [openapi.yaml](./openapi.yaml) file.
 * * **Technical Manual:** For detailed guidance on our data model and authentication, please visit our [Integration Guides](https://help.agileday.io/en/collections/9392755-integrations-apis).
 * * **Company Website:** Learn more about our mission at [agileday.com](https://www.agileday.com).
 * * **Support:** Need help? Contact our customer support team via the help center or [email us](mailto:help@agileday.com).
 *
 * ---
 *
 * ### **Key terminology**
 * * **projectlike / projectlikeId:** Some API endpoints and fields use the term "projectlike" instead of "project". A projectlike is either a Project or an Opportunity. These share the same underlying structure, so endpoints that work with both use `projectlikeId` to accept either a project ID or an opportunity ID.
 * * **reservation / reservationId:** Some API endpoints (notably V2 allocations) use `reservationId` instead of `openingId`. These refer to the same thing: an Opening. The Agileday UI always uses "Opening", but some API fields use "reservation" due to the underlying data model. When you see `reservationId`, pass an opening ID.
 * * **externalId:** Many entities (employees, projects, customers, skills, openings, etc.) support an `externalId` field. Use this to store the ID from your external system (CRM, ERP, HRIS) so you can look up Agileday records by your own identifiers. External IDs are strings, must be unique per entity type, and can be used for lookups via `/external_id/{external_id}` endpoints where available.
 *
 * ---
 *
 * ### **Versioning & Deprecation Policy**
 * The Agileday API uses **per-endpoint versioning** in the URL path (e.g., `/v1/opening`, `/v2/opening`). Each endpoint is versioned independently — a new version of one endpoint does not affect others.
 *
 * **Versioning rules:**
 * - **Non-breaking changes** (new optional fields, new optional query parameters, new enum values) are added to the current version without creating a new one.
 *
 * **Deprecation process:**
 * - Deprecated endpoints are marked with `deprecated: true` in this specification and include migration guidance in their description.
 * - We provide a **minimum of 3 months' notice** before removing any deprecated endpoint.
 * - During the deprecation period, both old and new versions remain fully functional.
 * - After the deprecation period, the old version may be removed at any time.
 *
 * ---
 */
export class Api<
  SecurityDataType extends unknown,
> extends HttpClient<SecurityDataType> {
  v1 = {
    /**
     * No description
     *
     * @tags HR:Abroad Info
     * @name GetAbroadInfo
     * @summary Get international assignment information for employee
     * @request GET:/v1/employee/id/{employee_id}/abroad_info
     * @secure
     * @response `200` `(AbroadInfo)[]` Successful operation
     * @response `400` `void` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getAbroadInfo: (employeeId: string, params: RequestParams = {}) =>
      this.request<AbroadInfo[], void>({
        path: `/v1/employee/id/${employeeId}/abroad_info`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description This endpoint handles both creation and update of abroad info. If the employee already has abroad info, it will be updated, otherwise a new entry will be created.
     *
     * @tags HR:Abroad Info
     * @name UpdateAbroadInfo
     * @summary Create or update international assignment information for employee
     * @request POST:/v1/employee/id/{employee_id}/abroad_info
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` Not found - International assignment information not found
     * @response `500` `void` Server error
     */
    updateAbroadInfo: (
      employeeId: string,
      data: AbroadInfoUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/abroad_info`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Retrieve a list of absences with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Projects:Absence Projects
     * @name GetAbsences
     * @summary Get all absences
     * @request GET:/v1/absence
     * @secure
     * @response `200` `(AbsenceResponse)[]` Absences retrieved successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAbsences: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<AbsenceResponse[], Error>({
        path: `/v1/absence`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Absence Projects
     * @name CreateAbsence
     * @summary Create a new absence
     * @request POST:/v1/absence
     * @secure
     * @response `200` `AbsenceResponse` Absence created successfully
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createAbsence: (data: AbsenceCreateData, params: RequestParams = {}) =>
      this.request<AbsenceResponse, Error>({
        path: `/v1/absence`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Absence Projects
     * @name GetAbsenceById
     * @summary Get an absence by ID
     * @request GET:/v1/absence/id/{id}
     * @secure
     * @response `200` `AbsenceResponse` Absence found
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAbsenceById: (id: string, params: RequestParams = {}) =>
      this.request<AbsenceResponse, Error>({
        path: `/v1/absence/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Absence Projects
     * @name UpdateAbsenceById
     * @summary Update an absence by ID
     * @request PATCH:/v1/absence/id/{id}
     * @secure
     * @response `200` `AbsenceResponse` Absence updated successfully
     * @response `400` `Error`
     * @response `500` `Error`
     */
    updateAbsenceById: (
      id: string,
      data: AbsenceCreateData,
      params: RequestParams = {},
    ) =>
      this.request<AbsenceResponse, Error>({
        path: `/v1/absence/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Absence Projects
     * @name DeleteAbsenceById
     * @summary Delete an absence by ID
     * @request DELETE:/v1/absence/id/{id}
     * @secure
     * @response `200` `void` Absence successfully deleted
     * @response `400` `Error`
     * @response `404` `void` Absence not found
     * @response `500` `Error`
     */
    deleteAbsenceById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error | void>({
        path: `/v1/absence/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns a paginated list of employees with their weekly hour summaries for a given month
     *
     * @tags Time Tracking:Actuals
     * @name GetActualsSummary
     * @summary Get actuals summary with employee weekly hours
     * @request GET:/v1/actuals/summary
     * @secure
     * @response `200` `ActualsSummaryResponse` Actuals summary with employee weekly hours
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `500` `Error`
     */
    getActualsSummary: (
      query: {
        /**
         * Month in YYYY-MM format (e.g., 2025-01)
         * @pattern ^\d{4}-\d{2}$
         */
        month: string;
        /**
         * Page number (1-based)
         * @min 1
         * @default 1
         */
        page?: number;
        /**
         * Number of employees per page
         * @min 1
         * @max 100
         * @default 50
         */
        pageSize?: number;
        /** Text search on employee name */
        search?: string;
        /** Filter by role IDs (comma-separated) */
        roles?: string;
        /** Filter by team IDs (comma-separated) */
        teams?: string;
        /** Filter by organization unit IDs (comma-separated) */
        organizationUnits?: string;
        /** Filter by company IDs (comma-separated) */
        companies?: string;
        /** Filter by country codes (comma-separated) */
        countries?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ActualsSummaryResponse, Error>({
        path: `/v1/actuals/summary`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of addresses with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or city) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Integration:Addresses
     * @name GetAddresses
     * @summary Get all addresses
     * @request GET:/v1/address
     * @secure
     * @response `200` `(Address)[]` OK
     * @response `500` `Error`
     */
    getAddresses: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<Address[], Error>({
        path: `/v1/address`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Addresses
     * @name CreateAddress
     * @summary Create a new address
     * @request POST:/v1/address
     * @secure
     * @response `201` `Address` Created
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createAddress: (data: AddressCreateRequest, params: RequestParams = {}) =>
      this.request<Address, Error>({
        path: `/v1/address`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Addresses
     * @name GetAddressById
     * @summary Get an address by ID
     * @request GET:/v1/address/id/{id}
     * @secure
     * @response `200` `Address` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAddressById: (id: string, params: RequestParams = {}) =>
      this.request<Address, Error>({
        path: `/v1/address/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Addresses
     * @name UpdateAddressById
     * @summary Update an address by ID
     * @request PATCH:/v1/address/id/{id}
     * @secure
     * @response `200` `Address` OK
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateAddressById: (
      id: string,
      data: AddressCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<Address, Error | void>({
        path: `/v1/address/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Addresses
     * @name GetAddressByExternalId
     * @summary Get an address by external ID
     * @request GET:/v1/address/external_id/{external_id}
     * @secure
     * @response `200` `Address` OK
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAddressByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<Address, Error>({
        path: `/v1/address/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Addresses
     * @name UpdateAddressByExternalId
     * @summary Update an address by external ID
     * @request PATCH:/v1/address/external_id/{external_id}
     * @secure
     * @response `200` `Address` OK
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateAddressByExternalId: (
      externalId: string,
      data: AddressCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<Address, Error>({
        path: `/v1/address/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve allocation financial data for a specified date range, including both historical and future allocations. This reporting API returns data that is precalculated by night time background job. So the data is behind one day. Allocations in the past will be updated for the last 6 months. Future allocations are refreshed up to 2 years ahead. **Date Range Behavior:** - `startDate`: INCLUSIVE - data from this date is included in results - `endDate`: EXCLUSIVE - data from this date is NOT included in results **Date Range Limit:** - The limit is three months **Examples:** - To get data for a single day: startDate=2025-01-15, endDate=2025-01-16 - To get Q1 2025 data: startDate=2025-01-01, endDate=2025-04-01 **Filtering:** Filters are combined using AND logic (all conditions must be met). Filters are optional. - employeeId - employeeExternalId - employeeEmail - projectId - projectExternalId - teamId - teamExternalId - businessUnitId - businessUnitExternalId - companyId - companyExternalId - customerId - customerExternalId
 *
 * @tags Reporting:Allocation Reporting
 * @name GetAllocationsWithFinancials
 * @summary Get all allocations with financial data from materialized view
 * @request GET:/v1/reporting/allocation
 * @secure
 * @response `200` `(AllocationWithFinancials)[]` Allocation financial reporting data retrieved successfully
 * @response `400` `Error`
 * @response `403` `{
  /** @example "Access denied: sales_admin role or above required" *\/
    error?: string,

}` Forbidden - Insufficient permissions
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getAllocationsWithFinancials: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /**
         * Employee id
         * @format uuid
         */
        employeeId?: string;
        /** Employee external id */
        employeeExternalId?: string;
        /** Employee email */
        employeeEmail?: string;
        /**
         * Project id
         * @format uuid
         */
        projectId?: string;
        /** Project external id */
        projectExternalId?: string;
        /**
         * Team id
         * @format uuid
         */
        teamId?: string;
        /** Team external id */
        teamExternalId?: string;
        /**
         * Business unit id
         * @format uuid
         */
        businessUnitId?: string;
        /** Business unit external id */
        businessUnitExternalId?: string;
        /**
         * Company id
         * @format uuid
         */
        companyId?: string;
        /** Company external id */
        companyExternalId?: string;
        /**
         * Customer id
         * @format uuid
         */
        customerId?: string;
        /** Customer external id */
        customerExternalId?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        AllocationWithFinancials[],
        | Error
        | {
            /** @example "Access denied: sales_admin role or above required" */
            error?: string;
          }
      >({
        path: `/v1/reporting/allocation`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of allocations with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or startDate) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Projects:Allocations
     * @name GetAllAllocations
     * @summary Get all allocations
     * @request GET:/v1/allocation
     * @secure
     * @response `200` `(AllocationResponse)[]` OK
     * @response `500` `Error`
     */
    getAllAllocations: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<AllocationResponse[], Error>({
        path: `/v1/allocation`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Projects:Allocations
 * @name AllocationCreate
 * @summary Create a new allocation
 * @request POST:/v1/allocation
 * @secure
 * @response `200` `{
    allocations?: (AllocationResponse)[],

}` Allocation created successfully
 * @response `400` `Error`
 * @response `500` `Error`
 */
    allocationCreate: (
      data: AllocationCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          allocations?: AllocationResponse[];
        },
        Error
      >({
        path: `/v1/allocation`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Projects:Allocations
 * @name UpdateAllocations
 * @summary Update allocations
 * @request PATCH:/v1/allocation
 * @secure
 * @response `200` `{
    allocations?: (AllocationResponse)[],

}` Allocations updated successfully
 * @response `400` `Error`
 * @response `500` `Error`
 */
    updateAllocations: (
      data: AllocationUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          allocations?: AllocationResponse[];
        },
        Error
      >({
        path: `/v1/allocation`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Allocations
     * @name GetAllocationById
     * @summary Get an allocation by ID
     * @request GET:/v1/allocation/id/{id}
     * @secure
     * @response `200` `AllocationResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationById: (id: string, params: RequestParams = {}) =>
      this.request<AllocationResponse, Error>({
        path: `/v1/allocation/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Projects:Allocations
 * @name DeleteAllocationById
 * @summary Delete an allocation by ID
 * @request DELETE:/v1/allocation/id/{id}
 * @secure
 * @response `200` `AllocationResponse` OK
 * @response `404` `{
    message?: string,

}` Allocation not found
 * @response `500` `{
    message?: string,

}` Internal server error
 */
    deleteAllocationById: (id: string, params: RequestParams = {}) =>
      this.request<
        AllocationResponse,
        {
          message?: string;
        }
      >({
        path: `/v1/allocation/id/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Projects:Allocations
 * @name GetAllocationsByOpeningId
 * @summary Get allocations by opening ID
 * @request GET:/v1/allocation/opening_id/{opening_id}
 * @secure
 * @response `200` `(AllocationResponse)[]` OK
 * @response `404` `{
    message?: string,

}` Allocations not found
 * @response `500` `{
    message?: string,

}` Internal server error
 */
    getAllocationsByOpeningId: (
      openingId: string,
      params: RequestParams = {},
    ) =>
      this.request<
        AllocationResponse[],
        {
          message?: string;
        }
      >({
        path: `/v1/allocation/opening_id/${openingId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all allocations within a date range
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllAllocationsWithinDateRange
     * @summary Get all allocations
     * @request GET:/v1/allocation_reporting
     * @secure
     * @response `200` `(Allocation1)[]` Get all allocations
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllAllocationsWithinDateRange: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific employee by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByEmployeeId
     * @summary Get allocations by employee id
     * @request GET:/v1/allocation_reporting/employee/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by employee id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByEmployeeId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/employee/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific employee by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByEmployeeExternalId
     * @summary Get allocations by employee external id
     * @request GET:/v1/allocation_reporting/employee/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by employee external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByEmployeeExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/employee/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific employee by email
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByEmployeeEmail
     * @summary Get allocations by employee email
     * @request GET:/v1/allocation_reporting/employee/email/{email}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by employee email
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByEmployeeEmail: (
      email: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/employee/email/${email}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific project by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByProjectId
     * @summary Get allocations by project id
     * @request GET:/v1/allocation_reporting/project/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by project id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByProjectId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/project/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific project by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByProjectExternalId
     * @summary Get allocations by project external id
     * @request GET:/v1/allocation_reporting/project/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by project external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByProjectExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/project/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific customer by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByCustomerId
     * @summary Get allocations by customer id
     * @request GET:/v1/allocation_reporting/customer/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by customer id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByCustomerId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/customer/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific customer by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByCustomerExternalId
     * @summary Get allocations by customer external id
     * @request GET:/v1/allocation_reporting/customer/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by customer external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByCustomerExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/customer/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific team by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByTeamId
     * @summary Get allocations by team id
     * @request GET:/v1/allocation_reporting/team/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by team id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByTeamId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/team/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific team by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByTeamExternalId
     * @summary Get allocations by team external id
     * @request GET:/v1/allocation_reporting/team/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by team external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByTeamExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/team/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific business unit by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByBusinessUnitExternalId
     * @summary Get allocations by business unit external id
     * @request GET:/v1/allocation_reporting/business_unit/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by business unit external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByBusinessUnitExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/business_unit/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific business unit by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByBusinessUnitId
     * @summary Get allocations by business unit id
     * @request GET:/v1/allocation_reporting/business_unit/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by business unit id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByBusinessUnitId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/business_unit/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific company by id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByCompanyId
     * @summary Get allocations by company id
     * @request GET:/v1/allocation_reporting/company/id/{id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by company id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByCompanyId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/company/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get allocations for a specific company by external id
     *
     * @tags Reporting:Legacy Allocation Reporting
     * @name GetAllocationsByCompanyExternalId
     * @summary Get allocations by company external id
     * @request GET:/v1/allocation_reporting/company/external_id/{external_id}
     * @secure
     * @response `200` `(Allocation1)[]` Get allocations by company external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllocationsByCompanyExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<Allocation1[], Error>({
        path: `/v1/allocation_reporting/company/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Uploads a new avatar image for the specified employee. The employee's avatarFileId will be automatically updated to point to the new file, and any previously uploaded avatar file will be deleted automatically.
     *
     * @tags Users:Avatar
     * @name AvatarCreate
     * @summary Update an employee's avatar
     * @request POST:/v1/avatar/{employee_id}
     * @secure
     * @response `200` `AvatarUpdateResponse` Avatar updated successfully. The employee's avatarFileId has been updated and any previous avatar file has been deleted.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    avatarCreate: (
      employeeId: string,
      data: {
        /**
         * Image file to upload as avatar
         * @format binary
         */
        image: File;
      },
      params: RequestParams = {},
    ) =>
      this.request<AvatarUpdateResponse, Error>({
        path: `/v1/avatar/${employeeId}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the avatar for the specified employee. The employee's avatarFileId will be cleared and the associated avatar file will be deleted from storage.
     *
     * @tags Users:Avatar
     * @name AvatarDelete
     * @summary Delete an employee's avatar
     * @request DELETE:/v1/avatar/{employee_id}
     * @secure
     * @response `200` `AvatarUpdateResponse` Avatar deleted successfully. The employee's avatarFileId has been cleared and the avatar file has been removed from storage.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    avatarDelete: (employeeId: string, params: RequestParams = {}) =>
      this.request<AvatarUpdateResponse, Error>({
        path: `/v1/avatar/${employeeId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Bank Details
     * @name GetBankDetails
     * @summary Get bank details for employee
     * @request GET:/v1/employee/id/{employee_id}/bank_details
     * @secure
     * @response `200` `BankDetails` Successful operation
     * @response `400` `void` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` Not found - Bank details not found for the employee
     * @response `500` `void` Server error
     */
    getBankDetails: (employeeId: string, params: RequestParams = {}) =>
      this.request<BankDetails, void>({
        path: `/v1/employee/id/${employeeId}/bank_details`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Bank Details
     * @name UpdateBankDetails
     * @summary Create or update bank details for employee
     * @request POST:/v1/employee/id/{employee_id}/bank_details
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateBankDetails: (
      employeeId: string,
      data: BankDetailsUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/bank_details`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * @description Get invoices paged
     *
     * @tags Finance:Billing
     * @name GetInvoicesPaged
     * @summary Get invoices paged (Subject to changes)
     * @request GET:/v1/billing/invoice
     * @secure
     * @response `200` `(InvoicesResponse)[]` Get invoice paged
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvoicesPaged: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate?: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate?: string;
        /**
         * Limit the amount of entries
         * @max 100
         */
        limit: number;
        /** Offset number used for pagination, i.e 50 would mean to skip the first 50 entries */
        offset: number;
        /** Defines how the invoices should be sorted */
        sortBy?:
          | "customerName"
          | "projectName"
          | "invoiceDate"
          | "invoiceNumber"
          | "status";
        orderBy?: "asc" | "desc";
        /** Defines if invoice rows should be included in the response */
        include?: "invoiceRows";
      },
      params: RequestParams = {},
    ) =>
      this.request<InvoicesResponse[], Error>({
        path: `/v1/billing/invoice`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get invoice by id
     *
     * @tags Finance:Billing
     * @name GetInvoiceById
     * @summary Get invoice by  id (Subject to changes)
     * @request GET:/v1/billing/invoice/id/{id}
     * @secure
     * @response `200` `(InvoicesResponse)[]` Get invoice by id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvoiceById: (id: string, params: RequestParams = {}) =>
      this.request<InvoicesResponse[], Error>({
        path: `/v1/billing/invoice/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update specific fields of an invoice by id
     *
     * @tags Finance:Billing
     * @name PatchInvoiceById
     * @summary Partially update invoice by id
     * @request PATCH:/v1/billing/invoice/id/{id}
     * @secure
     * @response `200` `InvoicesResponse` Updated
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    patchInvoiceById: (
      id: string,
      data: {
        status?:
          | "DRAFT"
          | "CREATED"
          | "READY_FOR_EXPORT"
          | "EXPORTED"
          | "DELETED";
        /** Invoice external id */
        externalId?: string;
        /**
         * Uninvoiced up until date
         * @format date
         */
        uninvoicedUntilDate?: string | null;
        /** Subject for the invoice */
        subject?: string | null;
        /**
         * Invoice date
         * @format date
         */
        invoiceDate?: string | null;
        /** Payment terms in days */
        paymentTerm?: number | null;
        /** Reference number for the invoice */
        referenceNumber?: string | null;
        /** Contact person name */
        contactPerson?: string | null;
        /**
         * Customer id
         * @format uuid
         */
        customerId?: string;
        /**
         * Customer address id
         * @format uuid
         */
        customerAddressId?: string | null;
        /**
         * Project id
         * @format uuid
         */
        projectlikeId?: string;
        /** Currency code */
        currencyId?: string | null;
        /**
         * Shipping date
         * @format date
         */
        shippingDate?: string | null;
        /**
         * Delivery start date
         * @format date
         */
        deliveryStartDate?: string | null;
        /**
         * Delivery end date
         * @format date
         */
        deliveryEndDate?: string | null;
        /** Invoice discount */
        discount?: number | null;
        /** Invoice discount type */
        discountType?: "PERCENTAGE" | "VALUE" | null;
        /** How the invoice should be grouped */
        grouping?: "TOTAL" | "TASKS_WITH_HOURS" | "PEOPLE";
        /** Whether to include comments */
        includeComments?: boolean;
        /** Whether to include hours */
        includeHours?: boolean;
        /** Whether to include names */
        includeNames?: boolean;
        /** Whether to include prices */
        includePrices?: boolean;
        /** Purchase order number */
        poNumber?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<InvoicesResponse, Error>({
        path: `/v1/billing/invoice/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get invoice PDF preview by invoice id
     *
     * @tags Finance:Billing
     * @name GetInvoicePdfPreview
     * @summary Get invoice PDF preview
     * @request GET:/v1/billing/invoice/id/{id}/preview/pdf
     * @secure
     * @response `200` `File` Get invoice PDF preview
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvoicePdfPreview: (id: string, params: RequestParams = {}) =>
      this.request<Blob, Error>({
        path: `/v1/billing/invoice/id/${id}/preview/pdf`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Get invoice PDF entries by invoice id
     *
     * @tags Finance:Billing
     * @name GetInvoicePdfEntries
     * @summary Get invoice PDF entries
     * @request GET:/v1/billing/invoice/id/{id}/entries/pdf
     * @secure
     * @response `200` `File` Get invoice PDF entries
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvoicePdfEntries: (id: string, params: RequestParams = {}) =>
      this.request<Blob, Error>({
        path: `/v1/billing/invoice/id/${id}/entries/pdf`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Retrieve a list of business units with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnits
     * @summary Get all BusinessUnits
     * @request GET:/v1/business_unit
     * @secure
     * @response `200` `(BusinessUnit)[]` Get all BusinessUnits
     * @response `500` `Error`
     */
    getBusinessUnits: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnit[], Error>({
        path: `/v1/business_unit`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new business unit (organization unit of type BUSINESS_UNIT). **Required:** `name` is the only required field. **Optional fields:** `externalId`, `description`, `startDate`, `endDate`. Dates must be strings in YYYY-MM-DD format. **Relationships:** Use the `relationships` array to link the business unit to addresses, leads, team members, or team offerings at creation time. Each relationship specifies: - `relationship`: One of `address`, `lead`, `teamMember`, `teamOffering` - `id` or `ids`: UUID(s) of the related entity (use `id` for single, `ids` for multiple) - `idField`: Usually `"id"` — the field to match against - `overwrite`: Replace existing relationships of this type - `ignoreMissing`: If true, skip missing IDs instead of failing **Example:** To create a business unit with a lead, include `relationships` with `relationship: "lead"` and `id` set to the employee UUID.
     *
     * @tags Core Data:Business Units
     * @name CreateBusinessUnit
     * @summary Create Business Unit
     * @request POST:/v1/business_unit
     * @secure
     * @response `200` `BusinessUnit` Create BusinessUnit
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createBusinessUnit: (
      data: BusinessUnitCreate,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnit, Error>({
        path: `/v1/business_unit`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get BusinessUnit by ID
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitById
     * @summary Get BusinessUnit by ID
     * @request GET:/v1/business_unit/id/{id}
     * @secure
     * @response `200` `BusinessUnit` Get BusinessUnit by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitById: (id: string, params: RequestParams = {}) =>
      this.request<BusinessUnit, Error>({
        path: `/v1/business_unit/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update BusinessUnit by ID
     *
     * @tags Core Data:Business Units
     * @name UpdateBusinessUnitById
     * @summary Update BusinessUnit by ID
     * @request PATCH:/v1/business_unit/id/{id}
     * @secure
     * @response `200` `BusinessUnit` Update BusinessUnit by ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateBusinessUnitById: (
      id: string,
      data: BusinessUnitCreate,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnit, Error | void>({
        path: `/v1/business_unit/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get BusinessUnit by external ID
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitByExternalId
     * @summary Get BusinessUnit by external ID
     * @request GET:/v1/business_unit/external_id/{external_id}
     * @secure
     * @response `200` `(BusinessUnit)[]` Get BusinessUnit by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnit[], Error>({
        path: `/v1/business_unit/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update BusinessUnit by external ID
     *
     * @tags Core Data:Business Units
     * @name UpdateBusinessUnitByExternalId
     * @summary Update BusinessUnit by external ID
     * @request PATCH:/v1/business_unit/external_id/{external_id}
     * @secure
     * @response `200` `BusinessUnit` Update BusinessUnit by external ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateBusinessUnitByExternalId: (
      externalId: string,
      data: BusinessUnitCreate,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnit, Error | void>({
        path: `/v1/business_unit/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of certificates with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Core Data:Certificates
     * @name GetCertificates
     * @summary Get a list of certificates
     * @request GET:/v1/certificate
     * @secure
     * @response `200` `(CertificateResponse)[]` OK
     * @response `500` `Error`
     */
    getCertificates: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<CertificateResponse[], Error>({
        path: `/v1/certificate`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name CreateCertificate
     * @summary Create a new certificate
     * @request POST:/v1/certificate
     * @secure
     * @response `201` `CertificateResponse` Created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createCertificate: (data: CertificateRequest, params: RequestParams = {}) =>
      this.request<CertificateResponse, Error>({
        path: `/v1/certificate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name GetCertificatesById
     * @summary Get a certificate by ID
     * @request GET:/v1/certificate/id/{id}
     * @secure
     * @response `200` `CertificateResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCertificatesById: (id: string, params: RequestParams = {}) =>
      this.request<CertificateResponse, Error>({
        path: `/v1/certificate/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name UpdateCertificateById
     * @summary Update a certificate by ID
     * @request PATCH:/v1/certificate/id/{id}
     * @secure
     * @response `200` `CertificateResponse` OK
     * @response `400` `Error`
     * @response `404` `void` Returns an empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateCertificateById: (
      id: string,
      data: CertificateUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CertificateResponse, Error | void>({
        path: `/v1/certificate/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name DeleteCertificateById
     * @summary Delete a certificate by ID
     * @request DELETE:/v1/certificate/id/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `404` `ErrorResponse` Not Found
     * @response `default` `ErrorResponse` Error
     */
    deleteCertificateById: (id: string, params: RequestParams = {}) =>
      this.request<void, ErrorResponse>({
        path: `/v1/certificate/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name GetCertificatesByExternalId
     * @summary Get a certificate by external ID
     * @request GET:/v1/certificate/external_id/{external_id}
     * @secure
     * @response `200` `CertificateResponse` OK
     * @response `404` `ErrorResponse` Not Found
     * @response `default` `ErrorResponse` Error
     */
    getCertificatesByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<CertificateResponse, ErrorResponse>({
        path: `/v1/certificate/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Certificates
     * @name UpdateCertificateByExternalId
     * @summary Update a certificate by external ID
     * @request PATCH:/v1/certificate/external_id/{external_id}
     * @secure
     * @response `200` `CertificateResponse` OK
     * @response `400` `Error`
     * @response `404` `void` Returns an empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateCertificateByExternalId: (
      externalId: string,
      data: CertificateUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CertificateResponse, Error | void>({
        path: `/v1/certificate/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all Companies
     *
     * @tags Core Data:Companies
     * @name GetCompanies
     * @summary Get all Companies
     * @request GET:/v1/company
     * @secure
     * @response `200` `(Company)[]` Get all Companies
     * @response `500` `Error`
     */
    getCompanies: (params: RequestParams = {}) =>
      this.request<Company[], Error>({
        path: `/v1/company`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new company (organization unit of type COMPANY). **Required:** `name` is the only required field. **Optional fields:** `externalId`, `description`, `startDate`, `endDate`. Dates must be strings in YYYY-MM-DD format. **Relationships:** Use the `relationships` array to link the company to addresses, leads, team members, or team offerings at creation time. Each relationship specifies: - `relationship`: One of `address`, `lead`, `teamMember`, `teamOffering` - `id` or `ids`: UUID(s) of the related entity (use `id` for single, `ids` for multiple) - `idField`: Usually `"id"` — the field to match against - `overwrite`: Replace existing relationships of this type - `ignoreMissing`: If true, skip missing IDs instead of failing **Example:** To create a company with a lead and address, include `relationships` with `relationship: "lead"` (with `id`) and `relationship: "address"` (with `id`).
     *
     * @tags Core Data:Companies
     * @name CreateCompany
     * @summary Create Company
     * @request POST:/v1/company
     * @secure
     * @response `201` `Company` Create Company
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createCompany: (data: CompanyCreate, params: RequestParams = {}) =>
      this.request<Company, Error>({
        path: `/v1/company`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Company by ID
     *
     * @tags Core Data:Companies
     * @name GetCompanyById
     * @summary Get Company by ID
     * @request GET:/v1/company/id/{id}
     * @secure
     * @response `200` `Company` Get Company by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyById: (id: string, params: RequestParams = {}) =>
      this.request<Company, Error>({
        path: `/v1/company/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Company by ID
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyById
     * @summary Update Company by ID
     * @request PATCH:/v1/company/id/{id}
     * @secure
     * @response `200` `Company` Update Company by ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateCompanyById: (
      id: string,
      data: CompanyCreate,
      params: RequestParams = {},
    ) =>
      this.request<Company, Error | void>({
        path: `/v1/company/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Company by external ID
     *
     * @tags Core Data:Companies
     * @name GetCompanyByExternalId
     * @summary Get Company by external ID
     * @request GET:/v1/company/external_id/{external_id}
     * @secure
     * @response `200` `(Company)[]` Get Company by external ID
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getCompanyByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<Company[], Error>({
        path: `/v1/company/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Company by external ID
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyByExternalId
     * @summary Update Company by external ID
     * @request PATCH:/v1/company/external_id/{external_id}
     * @secure
     * @response `200` `Company` Update Company by external ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateCompanyByExternalId: (
      externalId: string,
      data: CompanyCreate,
      params: RequestParams = {},
    ) =>
      this.request<Company, Error | void>({
        path: `/v1/company/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * @description - Returns a list of all currency rates in the system. - Only users with the subcontractor role or higher can access. - Returns 403 if the user does not have permission.
 *
 * @tags Finance:Currency Rates
 * @name GetAllCurrencyRates
 * @summary Get all currency rates
 * @request GET:/v1/currency_rates
 * @secure
 * @response `200` `{
    data?: (CurrencyRate)[],

}` List of all currency rates
 * @response `403` `void` Forbidden
 */
    getAllCurrencyRates: (params: RequestParams = {}) =>
      this.request<
        {
          data?: CurrencyRate[];
        },
        void
      >({
        path: `/v1/currency_rates`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description - Only users with the administrator role can upsert currency rates. - Previous rates with the same currency, baseCurrency, and date are replaced. - Each rate must have a unique combination of currency, baseCurrency, and date. - Currency and baseCurrency cannot be the same. - The date must be the first of the month or 1900-01-01. - If a new base currency is introduced, all rates must use the same base currency. - If a rate for 1900-01-01 is missing for a currency, it will be auto-added if not present in the database. - On validation errors, returns 400.
 *
 * @tags Finance:Currency Rates
 * @name UpsertCurrencyRates
 * @summary Upsert an array of currency rates
 * @request POST:/v1/currency_rates
 * @secure
 * @response `200` `{
    data?: (CurrencyRate)[],

}` Upserted currency rates
 * @response `400` `Error` Bad Request - validation or business rule error
 * @response `403` `void` Forbidden
 */
    upsertCurrencyRates: (
      data: CurrencyRateUpsertRequest[],
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: CurrencyRate[];
        },
        Error | void
      >({
        path: `/v1/currency_rates`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description - Returns the an array of the base currencies, which are the currencies with rateSource BASE - There should be only one base currency at a time. - If no base currencies are found, returns an empty array.
     *
     * @tags Finance:Currency Rates
     * @name GetBaseCurrency
     * @summary Get the base currency
     * @request GET:/v1/currency_rates/base
     * @secure
     * @response `200` `(string)[]` The base currencies (ISO 4217 currency codes)
     * @response `403` `void` Forbidden
     * @response `500` `Error` Internal Server Error
     */
    getBaseCurrency: (params: RequestParams = {}) =>
      this.request<string[], void | Error>({
        path: `/v1/currency_rates/base`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description - Returns all rates for the specified currency. - Only users with the subcontractor role or higher can access. - Returns 403 if the user does not have permission.
 *
 * @tags Finance:Currency Rates
 * @name GetRatesForCurrency
 * @summary Get all rates for a currency
 * @request GET:/v1/currency_rates/currency/{currency}
 * @secure
 * @response `200` `{
    data?: (CurrencyRate)[],

}` List of rates for the currency
 * @response `403` `void` Forbidden
 */
    getRatesForCurrency: (currency: string, params: RequestParams = {}) =>
      this.request<
        {
          data?: CurrencyRate[];
        },
        void
      >({
        path: `/v1/currency_rates/currency/${currency}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description - Deletes all rates for the specified currency. - Only users with the administrator role can delete rates. - Returns 204 on success. - Returns 403 if the user does not have permission.
     *
     * @tags Finance:Currency Rates
     * @name DeleteRatesForCurrency
     * @summary Delete all rates for a currency
     * @request DELETE:/v1/currency_rates/currency/{currency}
     * @secure
     * @response `204` `void` All rates for the currency deleted
     * @response `403` `void` Forbidden
     * @response `500` `Error` Internal Server Error
     */
    deleteRatesForCurrency: (currency: string, params: RequestParams = {}) =>
      this.request<void, void | Error>({
        path: `/v1/currency_rates/currency/${currency}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description - Deletes the rate for the specified currency and date. - Only users with the administrator role can delete rates. - The date must be the first of the month or 1900-01-01. - Returns 204 on success. - Returns 400 if the date is invalid. - Returns 403 if the user does not have permission.
     *
     * @tags Finance:Currency Rates
     * @name DeleteRateForCurrencyDate
     * @summary Delete a rate for a specified currency and date
     * @request DELETE:/v1/currency_rates/currency/{currency}/date/{date}
     * @secure
     * @response `204` `void` Rate deleted
     * @response `400` `Error` Bad Request - invalid input (e.g. invalid date)
     * @response `403` `void` Forbidden
     * @response `500` `Error` Internal Server Error
     */
    deleteRateForCurrencyDate: (
      currency: string,
      date: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error | void>({
        path: `/v1/currency_rates/currency/${currency}/date/${date}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description - Returns the current rate source for the given currency. - If the currency does not exist, returns 404. - Only users with the subcontractor role or higher can access.
     *
     * @tags Finance:Currency Rates
     * @name GetCurrencyRateSource
     * @summary Get the data source for a currency
     * @request GET:/v1/currency_rates/currency/{currency}/rate_source
     * @secure
     * @response `200` `CurrencyRateSourceResult` Data source for the currency
     * @response `403` `void` Forbidden
     * @response `404` `void` Not Found
     * @response `500` `Error` Internal Server Error
     */
    getCurrencyRateSource: (currency: string, params: RequestParams = {}) =>
      this.request<CurrencyRateSourceResult, void | Error>({
        path: `/v1/currency_rates/currency/${currency}/rate_source`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description - Only users with the administrator role can set the rate source. - The rate_source must be one of: ECB, API, or BASE. - If rate_source is ECB, the currency must be supported by the ECB. Otherwise, returns 400. - If rate_source is BASE, only one currency can have BASE as its rate source at a time. If another currency is already set as BASE, setting a different currency to BASE will return 400. When a new currency is set to BASE, all other currencies previously set as BASE are updated to API. - If the currency does not exist, returns 400. - On database or internal errors, returns 500.
 *
 * @tags Finance:Currency Rates
 * @name SetCurrencyRateSource
 * @summary Set the rate source for a currency
 * @request POST:/v1/currency_rates/currency/{currency}/rate_source
 * @secure
 * @response `200` `{
  /** ISO 4217 currency code *\/
    currency?: string,
  /** The new rate source *\/
    rate_source?: string,

}` Data source updated
 * @response `400` `Error` Bad Request - invalid input (e.g. ECB not allowed for currency)
 * @response `403` `void` Forbidden
 * @response `500` `Error` Internal Server Error
 */
    setCurrencyRateSource: (
      currency: string,
      data: {
        /** The new rate source */
        rate_source?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** ISO 4217 currency code */
          currency?: string;
          /** The new rate source */
          rate_source?: string;
        },
        Error | void
      >({
        path: `/v1/currency_rates/currency/${currency}/rate_source`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersCreate
     * @summary Create a new customer
     * @request POST:/v1/customer
     * @secure
     * @response `200` `CustomerResponse` Customer created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    customersCreate: (
      data: CustomerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CustomerResponse, Error>({
        path: `/v1/customer`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of customers with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Customers:Customer
     * @name CustomersRead
     * @summary Read all customers
     * @request GET:/v1/customer
     * @secure
     * @response `200` `(CustomerResponse)[]` Customers read
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    customersRead: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<CustomerResponse[], Error>({
        path: `/v1/customer`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersGetById
     * @summary Read a customer by ID
     * @request GET:/v1/customer/id/{id}
     * @secure
     * @response `200` `CustomerResponse` Get Customer by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    customersGetById: (id: string, params: RequestParams = {}) =>
      this.request<CustomerResponse, Error>({
        path: `/v1/customer/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersUpdateById
     * @summary Update a customer by ID
     * @request PATCH:/v1/customer/id/{id}
     * @secure
     * @response `200` `CustomerResponse` Update Customer by ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    customersUpdateById: (
      id: string,
      data: CustomerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CustomerResponse, Error | void>({
        path: `/v1/customer/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersDeleteById
     * @summary Delete a customer by ID
     * @request DELETE:/v1/customer/id/{id}
     * @secure
     * @response `200` `void` Customer deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    customersDeleteById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/customer/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersGetByExternalId
     * @summary Read a customer by external ID
     * @request GET:/v1/customer/external_id/{external_id}
     * @secure
     * @response `200` `(CustomerResponse)[]` Get Customer by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    customersGetByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<CustomerResponse[], Error>({
        path: `/v1/customer/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Customers:Customer
     * @name CustomersUpdateByExternalId
     * @summary Update a customer by external ID
     * @request PATCH:/v1/customer/external_id/{external_id}
     * @secure
     * @response `200` `CustomerResponse` Update Customer by external ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    customersUpdateByExternalId: (
      externalId: string,
      data: CustomerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CustomerResponse, Error | void>({
        path: `/v1/customer/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Template Resources
     * @name ListCvTemplateResources
     * @summary List all CV template resources
     * @request GET:/v1/cv-template-resource
     * @secure
     * @response `200` `ListCVTemplateResourcesResponse` Successful operation
     * @response `403` `void` Forbidden
     * @response `500` `void` Server error
     */
    listCvTemplateResources: (params: RequestParams = {}) =>
      this.request<ListCVTemplateResourcesResponse, void>({
        path: `/v1/cv-template-resource`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Template Resources
     * @name UploadCvTemplateResource
     * @summary Upload a CV template resource
     * @request POST:/v1/cv-template-resource
     * @secure
     * @response `201` `CVTemplateResourceUploadResponse` Resource created
     * @response `400` `CVTemplateResourceErrorResponse` Bad request
     * @response `403` `void` Forbidden
     * @response `500` `void` Server error
     */
    uploadCvTemplateResource: (
      data: CVTemplateResourceUploadRequest,
      params: RequestParams = {},
    ) =>
      this.request<
        CVTemplateResourceUploadResponse,
        CVTemplateResourceErrorResponse | void
      >({
        path: `/v1/cv-template-resource`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Template Resources
     * @name DeleteCvTemplateResource
     * @summary Delete a CV template resource
     * @request DELETE:/v1/cv-template-resource/{resourceId}
     * @secure
     * @response `204` `void` Successful operation
     * @response `403` `void` Forbidden
     * @response `404` `void` Resource not found
     * @response `500` `void` Server error
     */
    deleteCvTemplateResource: (
      resourceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/cv-template-resource/${resourceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Retrieve a list of employees with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, firstName, lastName, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Users:Profile
     * @name EmployeeList
     * @summary Return a list of employees
     * @request GET:/v1/employee
     * @secure
     * @response `200` `(EmployeeResponse)[]` A list of employees
     * @response `500` `Error`
     */
    employeeList: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponse[], Error>({
        path: `/v1/employee`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name CreateEmployee
     * @summary Create a new employee
     * @request POST:/v1/employee
     * @secure
     * @response `200` `EmployeeResponse` The created employee
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createEmployee: (data: EmployeeCreateRequest, params: RequestParams = {}) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeIdDetail
     * @summary Return an employee by its ID
     * @request GET:/v1/employee/id/{id}
     * @secure
     * @response `200` `EmployeeResponse` An employee
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeIdDetail: (id: string, params: RequestParams = {}) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeIdPartialUpdate
     * @summary Update an employee by its ID
     * @request PATCH:/v1/employee/id/{id}
     * @secure
     * @response `200` `EmployeeResponse` The updated employee
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    employeeIdPartialUpdate: (
      id: string,
      data: EmployeeUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponse, Error | void>({
        path: `/v1/employee/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeIdCostCreate
     * @summary Create a new costs for an employee
     * @request POST:/v1/employee/id/{id}/cost
     * @secure
     * @response `200` `EmployeeCostResponse` The created employee cost
     * @response `400` `Error`
     * @response `500` `Error`
     */
    employeeIdCostCreate: (
      id: string,
      data: CreateEmployeeCost,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeCostResponse, Error>({
        path: `/v1/employee/id/${id}/cost`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeIdCostPartialUpdate
     * @summary Update an employee costs by its ID
     * @request PATCH:/v1/employee/id/{id}/cost
     * @secure
     * @response `200` `EmployeeCostResponse` The updated employee cost
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeIdCostPartialUpdate: (
      id: string,
      data: UpdateEmployeeCost,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeCostResponse, Error>({
        path: `/v1/employee/id/${id}/cost`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeExternalIdDetail
     * @summary Return an employee by its External ID
     * @request GET:/v1/employee/external_id/{external_id}
     * @secure
     * @response `200` `EmployeeResponse` An employee
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeExternalIdDetail: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeExternalIdPartialUpdate
     * @summary Update an employee by its external ID
     * @request PATCH:/v1/employee/external_id/{external_id}
     * @secure
     * @response `200` `EmployeeResponse` The updated employee
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeExternalIdPartialUpdate: (
      externalId: string,
      data: EmployeeUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeEmailDetail
     * @summary Return an employee by its Email
     * @request GET:/v1/employee/email/{email}
     * @secure
     * @response `200` `EmployeeResponse` An employee
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeEmailDetail: (email: string, params: RequestParams = {}) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee/email/${email}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name EmployeeEmailPartialUpdate
     * @summary Update an employee by its email
     * @request PATCH:/v1/employee/email/{email}
     * @secure
     * @response `200` `EmployeeResponse` The updated employee
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    employeeEmailPartialUpdate: (
      email: string,
      data: EmployeeUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponse, Error>({
        path: `/v1/employee/email/${email}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment Details
     * @name GetEmploymentDetails
     * @summary Get employment details for employee
     * @request GET:/v1/employee/id/{employee_id}/employment_details
     * @secure
     * @response `200` `EmploymentDetails` Successful operation
     * @response `400` `void` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmploymentDetails: (employeeId: string, params: RequestParams = {}) =>
      this.request<EmploymentDetails, void>({
        path: `/v1/employee/id/${employeeId}/employment_details`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment Details
     * @name UpdateEmploymentDetails
     * @summary Update employment details for employee
     * @request POST:/v1/employee/id/{employee_id}/employment_details
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmploymentDetails: (
      employeeId: string,
      data: EmploymentDetailsUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/employment_details`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment History
     * @name GetEmploymentHistories
     * @summary Get employment histories for employee
     * @request GET:/v1/employee/id/{employee_id}/employment_history
     * @secure
     * @response `200` `(Employment)[]` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmploymentHistories: (employeeId: string, params: RequestParams = {}) =>
      this.request<Employment[], void>({
        path: `/v1/employee/id/${employeeId}/employment_history`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment History
     * @name CreateEmploymentHistory
     * @summary Create employment history for employee
     * @request POST:/v1/employee/id/{employee_id}/employment_history
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    createEmploymentHistory: (
      employeeId: string,
      data: EmploymentCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/employment_history`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment History
     * @name GetEmploymentHistory
     * @summary Get employment history for employee
     * @request GET:/v1/employee/id/{employee_id}/employment_history/{employment_id}
     * @secure
     * @response `200` `Employment` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmploymentHistory: (
      employeeId: string,
      employmentId: string,
      params: RequestParams = {},
    ) =>
      this.request<Employment, void>({
        path: `/v1/employee/id/${employeeId}/employment_history/${employmentId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment History
     * @name UpdateEmploymentHistory
     * @summary Update employment history for employee
     * @request PATCH:/v1/employee/id/{employee_id}/employment_history/{employment_id}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmploymentHistory: (
      employeeId: string,
      employmentId: string,
      data: EmploymentUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/employment_history/${employmentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Employment History
     * @name DeleteEmploymentHistory
     * @summary Delete employment history for employee
     * @request DELETE:/v1/employee/id/{employee_id}/employment_history/{employment_id}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    deleteEmploymentHistory: (
      employeeId: string,
      employmentId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/employment_history/${employmentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:Events
     * @name EventsQueryList
     * @summary Get a list of events
     * @request GET:/v1/events/query
     * @secure
     * @response `200` `(EventV2Response)[]` Events data
     * @response `400` `void` Invalid token
     * @response `403` `void` Not enough privileges
     */
    eventsQueryList: (
      query?: {
        /** A comma separated list of typenames to return (optional, defaults to all types available). See /v1/events/query/meta for a list of currently valid typenames. */
        typenames?: string;
        /** A comma separated list of operations to return (optional, defaults to all types available). See /v1/events/query/meta for a list of currently valid operations. */
        operations?: string;
        /**
         * The start of the time range to retrieve events for (optional, defaults to 100 years ago). Date-time format without timezone.
         * @format date-time
         * @example "2024-01-01T00:00:00.000000000"
         */
        start?: string;
        /**
         * The end of the time range to retrieve events for (optional, defaults to now). Date-time format without timezone.
         * @format date-time
         * @example "2024-12-31T23:59:59.999999999"
         */
        end?: string;
        /** The maximum number of events to return (optional, defaults to the maximum allowed). See /v1/events/query/meta for the current maximum number of events that can be returned. */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<EventV2Response[], void>({
        path: `/v1/events/query`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Integration:Events
 * @name EventsQueryMetaList
 * @summary Get metadata about currently available event types and operations
 * @request GET:/v1/events/query/meta
 * @secure
 * @response `200` `{
  /** @example ["Skill","EmployeeSkill","Like","Hours"] *\/
    validTypenames?: (string)[],
  /** @example ["INSERT","UPDATE","DELETE"] *\/
    validOperations?: (string)[],
  /** @example 1000 *\/
    maximumEvents?: number,

}` Event query metadata
 * @response `403` `void` Not enough privileges
 */
    eventsQueryMetaList: (params: RequestParams = {}) =>
      this.request<
        {
          /** @example ["Skill","EmployeeSkill","Like","Hours"] */
          validTypenames?: string[];
          /** @example ["INSERT","UPDATE","DELETE"] */
          validOperations?: string[];
          /** @example 1000 */
          maximumEvents?: number;
        },
        void
      >({
        path: `/v1/events/query/meta`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesCreateTraining
     * @summary Create a new training experience
     * @request POST:/v1/training
     * @secure
     * @response `200` `ExperienceResponse` Training created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    experiencesCreateTraining: (
      data: TrainingCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/training`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesReadTraining
     * @summary Get all training experiences
     * @request GET:/v1/training
     * @secure
     * @response `200` `(ExperienceResponse)[]` Training experiences retrieved
     * @response `500` `Error`
     */
    experiencesReadTraining: (params: RequestParams = {}) =>
      this.request<ExperienceResponse[], Error>({
        path: `/v1/training`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesGetTrainingById
     * @summary Get a training experience by ID
     * @request GET:/v1/training/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Get training by ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetTrainingById: (id: string, params: RequestParams = {}) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/training/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesUpdateTrainingById
     * @summary Update a training experience by ID
     * @request PATCH:/v1/training/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Update training by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateTrainingById: (
      id: string,
      data: TrainingUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/training/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesDeleteTrainingById
     * @summary Delete a training experience by ID
     * @request DELETE:/v1/training/id/{id}
     * @secure
     * @response `200` `void` Training deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteTrainingById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/training/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesGetTrainingByExternalId
     * @summary Get a training experience by external ID
     * @request GET:/v1/training/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Get training by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetTrainingByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/training/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesUpdateTrainingByExternalId
     * @summary Update a training experience by external ID
     * @request PATCH:/v1/training/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Update training by external ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateTrainingByExternalId: (
      externalId: string,
      data: TrainingUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/training/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Training
     * @name ExperiencesDeleteTrainingByExternalId
     * @summary Delete a training experience by external ID
     * @request DELETE:/v1/training/external_id/{external_id}
     * @secure
     * @response `200` `void` Training deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteTrainingByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/training/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesCreateEducation
     * @summary Create a new education experience
     * @request POST:/v1/education
     * @secure
     * @response `200` `ExperienceResponse` Education created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    experiencesCreateEducation: (
      data: EducationCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/education`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesReadEducation
     * @summary Get all education experiences
     * @request GET:/v1/education
     * @secure
     * @response `200` `(ExperienceResponse)[]` Education experiences retrieved
     * @response `500` `Error`
     */
    experiencesReadEducation: (params: RequestParams = {}) =>
      this.request<ExperienceResponse[], Error>({
        path: `/v1/education`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesGetEducationById
     * @summary Get an education experience by ID
     * @request GET:/v1/education/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Get education by ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetEducationById: (id: string, params: RequestParams = {}) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/education/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesUpdateEducationById
     * @summary Update an education experience by ID
     * @request PATCH:/v1/education/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Update education by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateEducationById: (
      id: string,
      data: EducationUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/education/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesDeleteEducationById
     * @summary Delete an education experience by ID
     * @request DELETE:/v1/education/id/{id}
     * @secure
     * @response `200` `void` Education deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteEducationById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/education/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesGetEducationByExternalId
     * @summary Get an education experience by external ID
     * @request GET:/v1/education/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Get education by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetEducationByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/education/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesUpdateEducationByExternalId
     * @summary Update an education experience by external ID
     * @request PATCH:/v1/education/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Update education by external ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateEducationByExternalId: (
      externalId: string,
      data: EducationUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/education/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Education
     * @name ExperiencesDeleteEducationByExternalId
     * @summary Delete an education experience by external ID
     * @request DELETE:/v1/education/external_id/{external_id}
     * @secure
     * @response `200` `void` Education deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteEducationByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/education/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesCreateHistoryProject
     * @summary Create a new history project experience
     * @request POST:/v1/history_project
     * @secure
     * @response `200` `HistoryProjectResponse` History project created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    experiencesCreateHistoryProject: (
      data: HistoryProjectCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<HistoryProjectResponse, Error>({
        path: `/v1/history_project`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesReadHistoryProject
     * @summary Get all history project experiences
     * @request GET:/v1/history_project
     * @secure
     * @response `200` `(HistoryProjectResponse)[]` History project experiences retrieved
     * @response `500` `Error`
     */
    experiencesReadHistoryProject: (params: RequestParams = {}) =>
      this.request<HistoryProjectResponse[], Error>({
        path: `/v1/history_project`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesGetHistoryProjectById
     * @summary Get a history project experience by ID
     * @request GET:/v1/history_project/id/{id}
     * @secure
     * @response `200` `HistoryProjectResponse` Get history project by ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetHistoryProjectById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<HistoryProjectResponse, Error>({
        path: `/v1/history_project/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesUpdateHistoryProjectById
     * @summary Update a history project experience by ID
     * @request PATCH:/v1/history_project/id/{id}
     * @secure
     * @response `200` `HistoryProjectResponse` Update history project by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateHistoryProjectById: (
      id: string,
      data: HistoryProjectUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<HistoryProjectResponse, Error>({
        path: `/v1/history_project/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesDeleteHistoryProjectById
     * @summary Delete a history project experience by ID
     * @request DELETE:/v1/history_project/id/{id}
     * @secure
     * @response `200` `void` History project deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteHistoryProjectById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/history_project/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesGetHistoryProjectByExternalId
     * @summary Get a history project experience by external ID
     * @request GET:/v1/history_project/external_id/{external_id}
     * @secure
     * @response `200` `HistoryProjectResponse` Get history project by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetHistoryProjectByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<HistoryProjectResponse, Error>({
        path: `/v1/history_project/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesUpdateHistoryProjectByExternalId
     * @summary Update a history project experience by external ID
     * @request PATCH:/v1/history_project/external_id/{external_id}
     * @secure
     * @response `200` `HistoryProjectResponse` Update history project by external ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateHistoryProjectByExternalId: (
      externalId: string,
      data: HistoryProjectUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<HistoryProjectResponse, Error>({
        path: `/v1/history_project/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:History Project
     * @name ExperiencesDeleteHistoryProjectByExternalId
     * @summary Delete a history project experience by external ID
     * @request DELETE:/v1/history_project/external_id/{external_id}
     * @secure
     * @response `200` `void` History project deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteHistoryProjectByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/history_project/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesCreateWorkExperience
     * @summary Create a new work experience
     * @request POST:/v1/work_experience
     * @secure
     * @response `200` `ExperienceResponse` Work experience created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    experiencesCreateWorkExperience: (
      data: WorkExperienceCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/work_experience`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesReadWorkExperience
     * @summary Get all work experiences
     * @request GET:/v1/work_experience
     * @secure
     * @response `200` `(ExperienceResponse)[]` Work experiences retrieved
     * @response `500` `Error`
     */
    experiencesReadWorkExperience: (params: RequestParams = {}) =>
      this.request<ExperienceResponse[], Error>({
        path: `/v1/work_experience`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesGetWorkExperienceById
     * @summary Get a work experience by ID
     * @request GET:/v1/work_experience/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Get work experience by ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetWorkExperienceById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/work_experience/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesUpdateWorkExperienceById
     * @summary Update a work experience by ID
     * @request PATCH:/v1/work_experience/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` Update work experience by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateWorkExperienceById: (
      id: string,
      data: WorkExperienceUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/work_experience/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesDeleteWorkExperienceById
     * @summary Delete a work experience by ID
     * @request DELETE:/v1/work_experience/id/{id}
     * @secure
     * @response `200` `void` Work experience deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteWorkExperienceById: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/work_experience/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesGetWorkExperienceByExternalId
     * @summary Get a work experience by external ID
     * @request GET:/v1/work_experience/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Get work experience by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesGetWorkExperienceByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/work_experience/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesUpdateWorkExperienceByExternalId
     * @summary Update a work experience by external ID
     * @request PATCH:/v1/work_experience/external_id/{external_id}
     * @secure
     * @response `200` `ExperienceResponse` Update work experience by external ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesUpdateWorkExperienceByExternalId: (
      externalId: string,
      data: WorkExperienceUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/work_experience/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Work Experience
     * @name ExperiencesDeleteWorkExperienceByExternalId
     * @summary Delete a work experience by external ID
     * @request DELETE:/v1/work_experience/external_id/{external_id}
     * @secure
     * @response `200` `void` Work experience deleted
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    experiencesDeleteWorkExperienceByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/work_experience/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Retrieve a list of experiences with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or title) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Users:Experiences
     * @name GetExperiences
     * @summary Get all experiences
     * @request GET:/v1/experience
     * @secure
     * @response `200` `(ExperienceResponse)[]` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getExperiences: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse[], Error>({
        path: `/v1/experience`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Experiences
     * @name GetExperiencesById
     * @summary Get an experience by ID
     * @request GET:/v1/experience/id/{id}
     * @secure
     * @response `200` `ExperienceResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getExperiencesById: (id: string, params: RequestParams = {}) =>
      this.request<ExperienceResponse, Error>({
        path: `/v1/experience/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Experiences
     * @name GetExperiencesByExternalId
     * @summary Get an experience by external ID
     * @request GET:/v1/experience/external_id/{external_id}
     * @secure
     * @response `200` `(ExperienceResponse)[]` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getExperiencesByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceResponse[], Error>({
        path: `/v1/experience/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns finance data for a project mapped to the legacy format.
     *
     * @tags Projects:Finance
     * @name GetProjectFinanceData
     * @summary Get finance data for a project
     * @request GET:/v1/project/id/{id}/finance
     * @secure
     * @response `200` `FinanceForecastNumbers` Finance data retrieved successfully
     * @response `401` `void` Unauthorized - Missing or invalid authentication
     * @response `403` `void` Forbidden - Insufficient permissions to access this project
     * @response `404` `void` Project not found
     * @response `500` `void` Internal server error
     */
    getProjectFinanceData: (id: string, params: RequestParams = {}) =>
      this.request<FinanceForecastNumbers, void>({
        path: `/v1/project/id/${id}/finance`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns finance data for an opportunity mapped to the legacy format.
     *
     * @tags Opportunities:Finance
     * @name GetOpportunityFinanceData
     * @summary Get finance data for an opportunity
     * @request GET:/v1/opportunity/id/{id}/finance
     * @secure
     * @response `200` `FinanceForecastNumbers` Finance data retrieved successfully
     * @response `401` `void` Unauthorized - Missing or invalid authentication
     * @response `403` `void` Forbidden - Insufficient permissions to access this opportunity
     * @response `404` `void` Opportunity not found
     * @response `500` `void` Internal server error
     */
    getOpportunityFinanceData: (id: string, params: RequestParams = {}) =>
      this.request<FinanceForecastNumbers, void>({
        path: `/v1/opportunity/id/${id}/finance`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns monthly financial data per calendar month for a project or opportunity. Each month combines actual (realized) amounts with projected backlog and sales, counting all allocations regardless of probability. **Access Control:** - Admin roles (agileday_admin, administrator, hr_admin, project_admin, sales_admin, staffing_admin) have full access - Employee role has access if they are: project manager, project assistant, customer manager, company manager, business unit lead, parent team lead, sales owner, or presales owner - Other roles have no access **Formats:** - Omit `format` (or set to anything other than `xlsx`) for a JSON response. - Set `format=xlsx` to download an XLSX file with one row per month.
 *
 * @tags Projects:Finance
 * @name GetMonthlyFinancials
 * @summary Get monthly financial data for a projectlike
 * @request GET:/v1/finance/projectlike/{projectlikeId}/monthly
 * @secure
 * @response `200` `{
  /** ISO 4217 currency code for all financial values *\/
    currencyCode?: string,
  /** Financial data broken down by calendar month *\/
    months?: (MonthlyFinancialsMonth)[],

}` Monthly financial data. Returns JSON by default, or an XLSX file when `format=xlsx` is specified.
 * @response `400` `void` Invalid request parameters
 * @response `401` `void` Unauthorized - Missing or invalid authentication
 * @response `403` `void` Forbidden - Insufficient permissions
 * @response `404` `void` Projectlike not found
 */
    getMonthlyFinancials: (
      projectlikeId: string,
      query?: {
        /**
         * Target currency for conversion. Options:
         * - specific code (e.g., "EUR", "USD")
         * - "primary": use tenant's primary currency
         * - "none": no conversion (default)
         */
        targetCurrencyCode?: string;
        /** Set to "xlsx" to download an XLSX file instead of JSON. */
        format?: "xlsx";
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** ISO 4217 currency code for all financial values */
          currencyCode?: string;
          /** Financial data broken down by calendar month */
          months?: MonthlyFinancialsMonth[];
        },
        void
      >({
        path: `/v1/finance/projectlike/${projectlikeId}/monthly`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name ListProjectFinancialTargets
     * @summary List financial targets for a project
     * @request GET:/v1/project/id/{id}/financial-target
     * @secure
     * @response `200` `(FinancialTargetResponse)[]` Financial targets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    listProjectFinancialTargets: (id: string, params: RequestParams = {}) =>
      this.request<FinancialTargetResponse[], Error>({
        path: `/v1/project/id/${id}/financial-target`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name CreateProjectFinancialTarget
     * @summary Create a financial target for a project
     * @request POST:/v1/project/id/{id}/financial-target
     * @secure
     * @response `201` `FinancialTargetResponse` Financial target created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createProjectFinancialTarget: (
      id: string,
      data: FinancialTargetCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/id/${id}/financial-target`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name GetProjectFinancialTargetById
     * @summary Get a financial target by ID
     * @request GET:/v1/project/id/{id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectFinancialTargetById: (
      id: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/id/${id}/financial-target/${targetId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name PatchProjectFinancialTargetById
     * @summary Partially update a financial target
     * @request PATCH:/v1/project/id/{id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchProjectFinancialTargetById: (
      id: string,
      targetId: string,
      data: FinancialTargetPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/id/${id}/financial-target/${targetId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name DeleteProjectFinancialTargetById
     * @summary Delete a financial target
     * @request DELETE:/v1/project/id/{id}/financial-target/{targetId}
     * @secure
     * @response `204` `object`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectFinancialTargetById: (
      id: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<object, Error>({
        path: `/v1/project/id/${id}/financial-target/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name ListProjectFinancialTargetsByExternalId
     * @summary List financial targets for a project by external ID
     * @request GET:/v1/project/external_id/{external_id}/financial-target
     * @secure
     * @response `200` `(FinancialTargetResponse)[]` Financial targets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    listProjectFinancialTargetsByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse[], Error>({
        path: `/v1/project/external_id/${externalId}/financial-target`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name CreateProjectFinancialTargetByExternalId
     * @summary Create a financial target for a project by external ID
     * @request POST:/v1/project/external_id/{external_id}/financial-target
     * @secure
     * @response `201` `FinancialTargetResponse` Financial target created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createProjectFinancialTargetByExternalId: (
      externalId: string,
      data: FinancialTargetCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/external_id/${externalId}/financial-target`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name GetProjectFinancialTargetByExternalId
     * @summary Get a financial target by project external ID
     * @request GET:/v1/project/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/external_id/${externalId}/financial-target/${targetId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name PatchProjectFinancialTargetByExternalId
     * @summary Patch a financial target by project external ID
     * @request PATCH:/v1/project/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchProjectFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      data: FinancialTargetPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/project/external_id/${externalId}/financial-target/${targetId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name DeleteProjectFinancialTargetByExternalId
     * @summary Delete a financial target by project external ID
     * @request DELETE:/v1/project/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `204` `object`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<object, Error>({
        path: `/v1/project/external_id/${externalId}/financial-target/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name ListOpportunityFinancialTargets
     * @summary List financial targets for an opportunity
     * @request GET:/v1/opportunity/id/{id}/financial-target
     * @secure
     * @response `200` `(FinancialTargetResponse)[]` Financial targets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    listOpportunityFinancialTargets: (id: string, params: RequestParams = {}) =>
      this.request<FinancialTargetResponse[], Error>({
        path: `/v1/opportunity/id/${id}/financial-target`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name CreateOpportunityFinancialTarget
     * @summary Create a financial target for an opportunity
     * @request POST:/v1/opportunity/id/{id}/financial-target
     * @secure
     * @response `201` `FinancialTargetResponse` Financial target created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createOpportunityFinancialTarget: (
      id: string,
      data: FinancialTargetCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/id/${id}/financial-target`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name GetOpportunityFinancialTargetById
     * @summary Get a financial target by opportunity ID
     * @request GET:/v1/opportunity/id/{id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunityFinancialTargetById: (
      id: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/id/${id}/financial-target/${targetId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name PatchOpportunityFinancialTargetById
     * @summary Patch a financial target by opportunity ID
     * @request PATCH:/v1/opportunity/id/{id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchOpportunityFinancialTargetById: (
      id: string,
      targetId: string,
      data: FinancialTargetPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/id/${id}/financial-target/${targetId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name DeleteOpportunityFinancialTargetById
     * @summary Delete a financial target by opportunity ID
     * @request DELETE:/v1/opportunity/id/{id}/financial-target/{targetId}
     * @secure
     * @response `204` `object`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpportunityFinancialTargetById: (
      id: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<object, Error>({
        path: `/v1/opportunity/id/${id}/financial-target/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name ListOpportunityFinancialTargetsByExternalId
     * @summary List financial targets for an opportunity by external ID
     * @request GET:/v1/opportunity/external_id/{external_id}/financial-target
     * @secure
     * @response `200` `(FinancialTargetResponse)[]` Financial targets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    listOpportunityFinancialTargetsByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse[], Error>({
        path: `/v1/opportunity/external_id/${externalId}/financial-target`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name CreateOpportunityFinancialTargetByExternalId
     * @summary Create a financial target for an opportunity by external ID
     * @request POST:/v1/opportunity/external_id/{external_id}/financial-target
     * @secure
     * @response `201` `FinancialTargetResponse` Financial target created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createOpportunityFinancialTargetByExternalId: (
      externalId: string,
      data: FinancialTargetCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/external_id/${externalId}/financial-target`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name GetOpportunityFinancialTargetByExternalId
     * @summary Get a financial target by opportunity external ID
     * @request GET:/v1/opportunity/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunityFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/external_id/${externalId}/financial-target/${targetId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name PatchOpportunityFinancialTargetByExternalId
     * @summary Patch a financial target by opportunity external ID
     * @request PATCH:/v1/opportunity/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `200` `FinancialTargetResponse` Financial target updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchOpportunityFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      data: FinancialTargetPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<FinancialTargetResponse, Error>({
        path: `/v1/opportunity/external_id/${externalId}/financial-target/${targetId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Finance:Financial Targets
     * @name DeleteOpportunityFinancialTargetByExternalId
     * @summary Delete a financial target by opportunity external ID
     * @request DELETE:/v1/opportunity/external_id/{external_id}/financial-target/{targetId}
     * @secure
     * @response `204` `object`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpportunityFinancialTargetByExternalId: (
      externalId: string,
      targetId: string,
      params: RequestParams = {},
    ) =>
      this.request<object, Error>({
        path: `/v1/opportunity/external_id/${externalId}/financial-target/${targetId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Get all flex balances with optional filtering
     *
     * @tags Time Tracking:Flex Balance
     * @name GetAllFlexBalances
     * @summary Get all flex balances
     * @request GET:/v1/flexbalance
     * @secure
     * @response `200` `(FlexBalance)[]` List of flex balances
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllFlexBalances: (
      query?: {
        /**
         * Timestamp in YYYY-MM-DDTHH:MM:SSZ format, inclusive
         * @format timestamp
         */
        updatedAfter?: string;
        /** Optional list of employee IDs to filter by */
        employeeId?: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<FlexBalance[], Error>({
        path: `/v1/flexbalance`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create new flex balance adjustments for employees
     *
     * @tags Time Tracking:Flex Balance
     * @name AddFlexBalances
     * @summary Add new flex balance adjustments
     * @request POST:/v1/flexbalance
     * @secure
     * @response `201` `(FlexBalance)[]` Created flex balance adjustments
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addFlexBalances: (
      data: FlexBalancePostRequest[],
      params: RequestParams = {},
    ) =>
      this.request<FlexBalance[], Error>({
        path: `/v1/flexbalance`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete multiple flex balance adjustments by their IDs
     *
     * @tags Time Tracking:Flex Balance
     * @name DeleteFlexBalances
     * @summary Delete flex balance adjustments
     * @request DELETE:/v1/flexbalance
     * @secure
     * @response `200` `DeleteMany` Deleted flex balance adjustments
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteFlexBalances: (
      query: {
        /** List of flex adjustment IDs to delete */
        flexAdjustmentIds: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<DeleteMany, Error>({
        path: `/v1/flexbalance`,
        method: "DELETE",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get flex balances for a specific employee
     *
     * @tags Time Tracking:Flex Balance
     * @name GetFlexBalancesByEmployeeId
     * @summary Get flex balances for specific employee
     * @request GET:/v1/flexbalance/{employeeId}
     * @secure
     * @response `200` `(FlexBalance)[]` List of flex balances for employee
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getFlexBalancesByEmployeeId: (
      employeeId: string,
      query?: {
        /**
         * Timestamp in YYYY-MM-DDTHH:MM:SSZ format, inclusive
         * @format timestamp
         */
        updatedAfter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<FlexBalance[], Error>({
        path: `/v1/flexbalance/${employeeId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update a specific flex balance adjustment for an employee
     *
     * @tags Time Tracking:Flex Balance
     * @name UpdateFlexBalance
     * @summary Update specific flex balance adjustment
     * @request PATCH:/v1/flexbalance/{employeeId}/{flexAdjustmentId}
     * @secure
     * @response `200` `FlexBalance` Updated flex balance adjustment
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateFlexBalance: (
      employeeId: string,
      flexAdjustmentId: string,
      data: FlexBalancePatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<FlexBalance, Error>({
        path: `/v1/flexbalance/${employeeId}/${flexAdjustmentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * @description Get flex balance totals for employees matching the filter criteria. Uses the same flex calculation as timecards. Use the `asOfDate` parameter to get historical flex balances for a specific date (e.g. `"2026-01-01"` for balances as of 1 January 2026). Without `asOfDate`, balances are calculated as of today. Supports pagination via `limit` (max 100, default 50) and `offset` query parameters.
 *
 * @tags Time Tracking:Flex Balance
 * @name GetFlexBalanceTotals
 * @summary Get flex balance totals for filtered employees
 * @request POST:/v1/flexbalance/totals
 * @secure
 * @response `200` `{
    totals: (FlexTotalWithEmployee)[],
  /** Total number of employees matching the filter *\/
    totalCount: number,
  /** Aggregate statistics for all employees matching the filter (not just the current page) *\/
    aggregates: {
  /** Sum of flex balance in minutes for all employees matching the filter *\/
    totalFlexMinutes: number,
  /**
   * Average flex balance in minutes for all employees matching the filter
   * @format float
   *\/
    averageFlexMinutes: number,
  /** Number of employees included in the aggregate calculation (employees with flex hours enabled) *\/
    employeeCount: number,

},

}` List of flex balance totals with employee information
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getFlexBalanceTotals: (
      data: {
        /** A boolean expression for filtering */
        filter: BackendBoolExp;
        /**
         * Free text search for employee name
         * @maxLength 100
         */
        search?: string;
        /**
         * Calculate flex balance as of this date (YYYY-MM-DD). Defaults to today if not provided.
         * Use this to retrieve historical flex balances for reporting or payroll (e.g. end-of-year snapshots).
         * @format date
         */
        asOfDate?: string;
      },
      query?: {
        /**
         * Maximum number of employees to return per page (default 50, max 100)
         * @max 100
         * @default 50
         */
        limit?: number;
        /**
         * Number of employees to skip for pagination (default 0). Use with `limit` to page through results.
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort by
         * @default "name"
         */
        sortBy?: "name";
        /**
         * Sort direction
         * @default "asc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          totals: FlexTotalWithEmployee[];
          /** Total number of employees matching the filter */
          totalCount: number;
          /** Aggregate statistics for all employees matching the filter (not just the current page) */
          aggregates: {
            /** Sum of flex balance in minutes for all employees matching the filter */
            totalFlexMinutes: number;
            /**
             * Average flex balance in minutes for all employees matching the filter
             * @format float
             */
            averageFlexMinutes: number;
            /** Number of employees included in the aggregate calculation (employees with flex hours enabled) */
            employeeCount: number;
          };
        },
        Error
      >({
        path: `/v1/flexbalance/totals`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get current total flex balance for a specific employee
     *
     * @tags Time Tracking:Flex Balance
     * @name GetFlexBalanceTotalByEmployeeId
     * @summary Get total flex balance for specific employee
     * @request GET:/v1/flexbalance/totals/{employeeId}
     * @secure
     * @response `200` `FlexSummary` Flex balance total for employee
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getFlexBalanceTotalByEmployeeId: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<FlexSummary, Error>({
        path: `/v1/flexbalance/totals/${employeeId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name GetHrNotes
     * @summary Get HR notes for an employee
     * @request GET:/v1/employee/id/{employee_id}/hr_note
     * @secure
     * @response `200` `GetHrNotesResponse` Successful operation
     * @response `400` `HrNotesErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getHrNotes: (employeeId: string, params: RequestParams = {}) =>
      this.request<GetHrNotesResponse, HrNotesErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_note`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name CreateHrNote
     * @summary Create a HR note
     * @request POST:/v1/employee/id/{employee_id}/hr_note
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `HrNotesErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    createHrNote: (
      employeeId: string,
      data: HrNoteCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, HrNotesErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_note`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name GetHrNote
     * @summary Get a HR note
     * @request GET:/v1/employee/id/{employee_id}/hr_note/{hrNoteId}
     * @secure
     * @response `200` `HrNote` Successful operation
     * @response `400` `HrNotesErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR note not found
     * @response `500` `void` Server error
     */
    getHrNote: (
      employeeId: string,
      hrNoteId: string,
      params: RequestParams = {},
    ) =>
      this.request<HrNote, HrNotesErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_note/${hrNoteId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name UpdateHrNote
     * @summary Update a HR note
     * @request PATCH:/v1/employee/id/{employee_id}/hr_note/{hrNoteId}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `HrNotesErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR note not found
     * @response `500` `void` Server error
     */
    updateHrNote: (
      employeeId: string,
      hrNoteId: string,
      data: HrNoteUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, HrNotesErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_note/${hrNoteId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name DeleteHrNote
     * @summary Delete a HR note
     * @request DELETE:/v1/employee/id/{employee_id}/hr_note/{hrNoteId}
     * @secure
     * @response `204` `void` Successful operation
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR note not found
     * @response `500` `void` Server error
     */
    deleteHrNote: (
      employeeId: string,
      hrNoteId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/hr_note/${hrNoteId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name GetEmployeeAdminHrInformation
     * @summary Get employee administrative HR information
     * @request GET:/v1/employee/id/{employee_id}/admin_hr_information
     * @secure
     * @response `200` `EmployeeAdminInformation` Successful operation
     * @response `400` `void` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeAdminHrInformation: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeAdminInformation, void>({
        path: `/v1/employee/id/${employeeId}/admin_hr_information`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Admin
     * @name UpdateEmployeeAdminHrInformation
     * @summary Update employee administrative HR information
     * @request POST:/v1/employee/id/{employee_id}/admin_hr_information
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeAdminHrInformation: (
      employeeId: string,
      data: EmployeeAdminInformation,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/admin_hr_information`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Custom Fields
     * @name GetHrCustomFields
     * @summary Retrieve all custom field definitions
     * @request GET:/v1/hr/custom_fields
     * @secure
     * @response `200` `(HRCustomField)[]` Successful operation
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getHrCustomFields: (params: RequestParams = {}) =>
      this.request<HRCustomField[], void>({
        path: `/v1/hr/custom_fields`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags HR:Custom Fields
 * @name CreateHrCustomField
 * @summary Create a new custom field definition
 * @request POST:/v1/hr/custom_fields
 * @secure
 * @response `201` `{
  /** @format uuid *\/
    id?: string,

}` Successfully created
 * @response `400` `void` Bad request - Invalid request format
 * @response `403` `void` Forbidden - User does not have permission to access this endpoint
 * @response `409` `Error`
 * @response `500` `void` Server error
 */
    createHrCustomField: (
      data: HRCustomFieldCreate,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** @format uuid */
          id?: string;
        },
        void | Error
      >({
        path: `/v1/hr/custom_fields`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Custom Fields
     * @name UpdateHrCustomField
     * @summary Update a custom field definition
     * @request PUT:/v1/hr/custom_fields/{field_id}
     * @secure
     * @response `204` `void` Successfully updated
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` Not found - Custom field does not exist
     * @response `409` `Error`
     * @response `500` `void` Server error
     */
    updateHrCustomField: (
      fieldId: string,
      data: HRCustomFieldUpdate,
      params: RequestParams = {},
    ) =>
      this.request<void, void | Error>({
        path: `/v1/hr/custom_fields/${fieldId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Custom Fields
     * @name DeleteHrCustomField
     * @summary Delete a custom field definition
     * @request DELETE:/v1/hr/custom_fields/{field_id}
     * @secure
     * @response `204` `void` Successfully deleted
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` Not found - Custom field does not exist
     * @response `500` `void` Server error
     */
    deleteHrCustomField: (fieldId: string, params: RequestParams = {}) =>
      this.request<void, void>({
        path: `/v1/hr/custom_fields/${fieldId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Documents
     * @name GetHrDocuments
     * @summary Get HR documents for an employee
     * @request GET:/v1/employee/id/{employee_id}/hr_document/type/{documentType}
     * @secure
     * @response `200` `GetHrDocumentsResponse` Successful operation
     * @response `400` `HrDocumentsErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getHrDocuments: (
      employeeId: string,
      documentType: "generic" | "salary-related",
      params: RequestParams = {},
    ) =>
      this.request<GetHrDocumentsResponse, HrDocumentsErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_document/type/${documentType}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Documents
     * @name UploadHrDocument
     * @summary Upload a HR document
     * @request POST:/v1/employee/id/{employee_id}/hr_document/type/{documentType}
     * @secure
     * @response `200` `HrDocumentUploadResponse` Successful operation
     * @response `400` `HrDocumentsErrorResponse` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    uploadHrDocument: (
      employeeId: string,
      documentType: "generic" | "salary-related",
      data: HrDocumentUploadRequest,
      params: RequestParams = {},
    ) =>
      this.request<HrDocumentUploadResponse, HrDocumentsErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_document/type/${documentType}`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.FormData,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Documents
     * @name GetHrDocument
     * @summary Get a HR document
     * @request GET:/v1/employee/id/{employee_id}/hr_document/id/{hrDocumentId}
     * @secure
     * @response `200` `HrDocument` Successful operation
     * @response `400` `HrDocumentsErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR document not found
     * @response `500` `void` Server error
     */
    getHrDocument: (
      employeeId: string,
      hrDocumentId: string,
      params: RequestParams = {},
    ) =>
      this.request<HrDocument, HrDocumentsErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_document/id/${hrDocumentId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Documents
     * @name UpdateHrDocument
     * @summary Update a HR document
     * @request PATCH:/v1/employee/id/{employee_id}/hr_document/id/{hrDocumentId}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `HrDocumentsErrorResponse` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR document not found
     * @response `500` `void` Server error
     */
    updateHrDocument: (
      employeeId: string,
      hrDocumentId: string,
      data: HrDocumentUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, HrDocumentsErrorResponse | void>({
        path: `/v1/employee/id/${employeeId}/hr_document/id/${hrDocumentId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.FormData,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Documents
     * @name DeleteHrDocument
     * @summary Delete a HR document
     * @request DELETE:/v1/employee/id/{employee_id}/hr_document/id/{hrDocumentId}
     * @secure
     * @response `204` `void` Successful operation
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` HR document not found
     * @response `500` `void` Server error
     */
    deleteHrDocument: (
      employeeId: string,
      hrDocumentId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/hr_document/id/${hrDocumentId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Get investments with pagination support
     *
     * @tags Finance:Investments
     * @name GetInvestmentsPaged
     * @summary Get investments paged
     * @request GET:/v1/finance/investment
     * @secure
     * @response `200` `(InvestmentResponse)[]` Get investments paged
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvestmentsPaged: (
      query?: {
        /**
         * Limit the amount of entries. Default is 50.
         * @max 10000
         */
        limit?: number;
        /** Offset number used for pagination, i.e 50 would mean to skip the first 50 entries */
        offset?: number;
        /**
         * Filter investments by project or opportunity id
         * @format uuid
         */
        projectlikeId?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<InvestmentResponse[], Error>({
        path: `/v1/finance/investment`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new investment for a project or opportunity
     *
     * @tags Finance:Investments
     * @name CreateInvestment
     * @summary Create a new investment
     * @request POST:/v1/finance/investment
     * @secure
     * @response `201` `InvestmentResponse` Investment created
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createInvestment: (data: InvestmentRequest, params: RequestParams = {}) =>
      this.request<InvestmentResponse, Error>({
        path: `/v1/finance/investment`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get a specific investment by its ID
     *
     * @tags Finance:Investments
     * @name GetInvestmentById
     * @summary Get investment by id
     * @request GET:/v1/finance/investment/{id}
     * @secure
     * @response `200` `InvestmentResponse` Get investment by id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvestmentById: (id: string, params: RequestParams = {}) =>
      this.request<InvestmentResponse, Error>({
        path: `/v1/finance/investment/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update an existing investment
     *
     * @tags Finance:Investments
     * @name UpdateInvestment
     * @summary Update investment by id
     * @request PUT:/v1/finance/investment/{id}
     * @secure
     * @response `200` `InvestmentResponse` Investment updated
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateInvestment: (
      id: string,
      data: InvestmentRequest,
      params: RequestParams = {},
    ) =>
      this.request<InvestmentResponse, Error>({
        path: `/v1/finance/investment/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete an existing investment
     *
     * @tags Finance:Investments
     * @name DeleteInvestment
     * @summary Delete investment by id
     * @request DELETE:/v1/finance/investment/{id}
     * @secure
     * @response `204` `object`
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteInvestment: (id: string, params: RequestParams = {}) =>
      this.request<object, Error>({
        path: `/v1/finance/investment/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns a paginated list of all managerial positions. Supports sorting, ordering, and filtering via query parameters.
 *
 * @tags Core Data:Managerial Positions
 * @name GetManagerialPositions
 * @summary List managerial positions
 * @request GET:/v1/position
 * @secure
 * @response `200` `{
  /** Array of managerial position objects. *\/
    data: (ManagerialPositionResponse)[],
    pagination: PaginationInfo,

}` A paginated list of managerial positions.
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getManagerialPositions: (
      query?: {
        /**
         * Maximum number of results to return per page.
         * @min 1
         * @default 100
         */
        limit?: number;
        /**
         * Number of results to skip before returning. Used for pagination.
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by.
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction.
         * @default "desc"
         */
        orderBy?: "asc" | "desc";
        /**
         * JSON filter string for server-side filtering of results.
         * Supported fields: id, name, unique, targetType, searchText, createdAt, updatedAt.
         *
         * Example to find by name: `{"name":{"contains":"Lead"}}`
         * Example to search: `{"searchText":"Manager"}`
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** Array of managerial position objects. */
          data: ManagerialPositionResponse[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v1/position`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new managerial position with the specified name, target types, and uniqueness constraint. The position name should be descriptive of the role (e.g. "Team Lead", "Account Manager").
     *
     * @tags Core Data:Managerial Positions
     * @name CreateManagerialPosition
     * @summary Create a new managerial position
     * @request POST:/v1/position
     * @secure
     * @response `201` `ManagerialPositionResponse` Managerial position created successfully. Returns the created position.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    createManagerialPosition: (
      data: ManagerialPositionCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerialPositionResponse, Error>({
        path: `/v1/position`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full details of a single managerial position identified by its UUID.
     *
     * @tags Core Data:Managerial Positions
     * @name GetManagerialPositionById
     * @summary Get managerial position by ID
     * @request GET:/v1/position/{id}
     * @secure
     * @response `200` `ManagerialPositionResponse` The requested managerial position.
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getManagerialPositionById: (id: string, params: RequestParams = {}) =>
      this.request<ManagerialPositionResponse, Error>({
        path: `/v1/position/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partially updates a managerial position. Only the fields provided in the request body will be modified; omitted fields remain unchanged.
     *
     * @tags Core Data:Managerial Positions
     * @name UpdateManagerialPositionById
     * @summary Update managerial position
     * @request PATCH:/v1/position/{id}
     * @secure
     * @response `200` `ManagerialPositionResponse` Managerial position updated successfully. Returns the full updated position.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateManagerialPositionById: (
      id: string,
      data: ManagerialPositionUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerialPositionResponse, Error>({
        path: `/v1/position/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Permanently deletes a managerial position. This will also remove any assignments of this position to employees. This action cannot be undone.
     *
     * @tags Core Data:Managerial Positions
     * @name DeleteManagerialPositionById
     * @summary Delete managerial position
     * @request DELETE:/v1/position/{id}
     * @secure
     * @response `204` `void` Managerial position deleted successfully. No content returned.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteManagerialPositionById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/position/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns all statically registered OAuth 2.1 clients for the tenant. Dynamically registered clients (created via the RFC 7591 `/register` endpoint) are not included in this list. Each client entry includes its full configuration but never exposes the client secret — secrets are only returned at creation time or after an explicit regeneration. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name ListOAuthClients
     * @summary List all OAuth clients
     * @request GET:/v1/oauth/clients
     * @secure
     * @response `200` `(OAuthClient)[]` List of OAuth clients
     * @response `403` `Error` Forbidden - Administrator role required
     */
    listOAuthClients: (params: RequestParams = {}) =>
      this.request<OAuthClient[], Error>({
        path: `/v1/oauth/clients`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new statically registered OAuth 2.1 client. The server generates a cryptographically random `client_id` and `client_secret`. **The `client_secret` is returned only in this response and cannot be retrieved again.** Store it in a secrets manager immediately. If the secret is lost, use the regenerate-secret endpoint to issue a new one. The client is immediately active after creation. Configure `redirect_uris` with all callback URLs the client application will use during the authorization code flow. All redirect URIs must use HTTPS in production. To restrict which MCP tools the client can invoke, set `allowed_tools` to a list of tool names from `GET /v1/mcp/tools`. Leave it null or omit it to allow all tools. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name CreateOAuthClient
     * @summary Create a new OAuth client
     * @request POST:/v1/oauth/clients
     * @secure
     * @response `201` `OAuthClientWithSecret` Client created successfully
     * @response `400` `Error` Invalid request
     * @response `403` `Error` Forbidden - Administrator role required
     */
    createOAuthClient: (
      data: OAuthClientCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OAuthClientWithSecret, Error>({
        path: `/v1/oauth/clients`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full configuration of a specific OAuth client by its `client_id`. The client secret is never included in the response. Returns 404 if the client does not exist or has been deleted. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name GetOAuthClient
     * @summary Get a single OAuth client
     * @request GET:/v1/oauth/clients/{clientId}
     * @secure
     * @response `200` `OAuthClient` Client details
     * @response `403` `Error` Forbidden - Administrator role required
     * @response `404` `Error` Client not found
     */
    getOAuthClient: (clientId: string, params: RequestParams = {}) =>
      this.request<OAuthClient, Error>({
        path: `/v1/oauth/clients/${clientId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the configuration of an existing OAuth client. All fields in the request body replace the current values — omitted optional fields are left unchanged. Changes take effect immediately for all subsequent authentication requests. **Existing issued tokens are not affected** by configuration changes; they remain valid until they expire. To deactivate a client without deleting it, set `is_active` to `false`. This blocks all new authentication attempts while preserving the client record. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name UpdateOAuthClient
     * @summary Update an OAuth client
     * @request PUT:/v1/oauth/clients/{clientId}
     * @secure
     * @response `200` `OAuthClient` Client updated successfully
     * @response `400` `Error` Invalid request
     * @response `403` `Error` Forbidden - Administrator role required
     * @response `404` `Error` Client not found
     */
    updateOAuthClient: (
      clientId: string,
      data: OAuthClientUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OAuthClient, Error>({
        path: `/v1/oauth/clients/${clientId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Permanently revokes an OAuth client. The deletion is immediate — the client can no longer be used for authentication. **Existing valid tokens issued to this client may still be accepted until they naturally expire.** Deletion cannot be undone via the API. If you need to temporarily suspend a client rather than remove it, use `PUT /v1/oauth/clients/{clientId}` with `is_active: false` instead. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name DeleteOAuthClient
     * @summary Delete an OAuth client
     * @request DELETE:/v1/oauth/clients/{clientId}
     * @secure
     * @response `204` `void` Client deleted successfully
     * @response `403` `Error` Forbidden - Administrator role required
     * @response `404` `Error` Client not found
     */
    deleteOAuthClient: (clientId: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/oauth/clients/${clientId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Generates a new client secret for an existing OAuth client. **The previous secret is invalidated immediately** — any applications still using it will fail to authenticate from this point on. The new secret is returned only in this response and cannot be retrieved again. Update all applications using this client before calling this endpoint, or coordinate the secret rotation with minimal downtime. This endpoint is also the recovery path if a secret is lost: since secrets cannot be retrieved after creation, regeneration is the only way to obtain a usable secret. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name RegenerateOAuthClientSecret
     * @summary Regenerate client secret
     * @request POST:/v1/oauth/clients/{clientId}/regenerate-secret
     * @secure
     * @response `200` `OAuthClientSecretResponse` Secret regenerated successfully
     * @response `403` `Error` Forbidden - Administrator role required
     * @response `404` `Error` Client not found
     */
    regenerateOAuthClientSecret: (
      clientId: string,
      params: RequestParams = {},
    ) =>
      this.request<OAuthClientSecretResponse, Error>({
        path: `/v1/oauth/clients/${clientId}/regenerate-secret`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the tenant-level OAuth configuration, including the master enable/disable switch and all policies governing dynamic client registration (RFC 7591). When `oauth_enabled` is `false`, no OAuth authentication flows will succeed for any client — this acts as a global kill switch regardless of individual client configurations. When `dynamic_clients_enabled` is `true`, external applications can self-register as OAuth clients at runtime via the `/register` endpoint, within the constraints defined by `dynamic_client_minimum_role`, `dynamic_client_maximum_role`, `dynamic_client_allowed_tools`, and the token validity settings. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name GetOAuthSettings
     * @summary Get OAuth settings
     * @request GET:/v1/oauth/settings
     * @secure
     * @response `200` `OAuthSettings` OAuth settings
     * @response `403` `Error` Forbidden - Administrator role required
     */
    getOAuthSettings: (params: RequestParams = {}) =>
      this.request<OAuthSettings, Error>({
        path: `/v1/oauth/settings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the tenant-level OAuth configuration. All fields in the request body replace the current values. **Disabling OAuth** (`oauth_enabled: false`) immediately blocks all OAuth authentication flows for the tenant. Any in-flight authorization requests will fail. Use this as an emergency kill switch if OAuth access needs to be suspended. **Dynamic client registration** (`dynamic_clients_enabled`) controls whether external applications can self-register via RFC 7591. When disabled, only statically registered clients (managed via `POST /v1/oauth/clients`) can authenticate. Dynamic registration is useful for enabling AI assistants to register themselves without administrator involvement, but should be paired with conservative `dynamic_client_minimum_role` and short token lifetimes for security. `dynamic_client_max_session_duration_seconds` sets an absolute wall-clock limit from the initial authorization, after which refresh tokens are rejected even if they have not individually expired. This bounds the lifetime of any single session regardless of refresh token validity. Requires administrator role.
     *
     * @tags Integration:OAuth Clients
     * @name UpdateOAuthSettings
     * @summary Update OAuth settings
     * @request PUT:/v1/oauth/settings
     * @secure
     * @response `200` `OAuthSettings` Settings updated successfully
     * @response `400` `Error` Invalid request
     * @response `403` `Error` Forbidden - Administrator role required
     */
    updateOAuthSettings: (
      data: OAuthSettingsUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OAuthSettings, Error>({
        path: `/v1/oauth/settings`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `GET /v2/opening` instead, which supports pagination, filtering, and sorting.
     *
     * @tags Projects:Openings
     * @name GetOpenings
     * @summary Get all openings (DEPRECATED - use GET /v2/opening)
     * @request GET:/v1/opening
     * @deprecated
     * @secure
     * @response `200` `(OpeningResponse)[]` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpenings: (params: RequestParams = {}) =>
      this.request<OpeningResponse[], Error>({
        path: `/v1/opening`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `POST /v2/opening` instead, which supports pagination, filtering, and sorting.
     *
     * @tags Projects:Openings
     * @name OpeningCreate
     * @summary Create a new opening (DEPRECATED - use POST /v2/opening)
     * @request POST:/v1/opening
     * @deprecated
     * @secure
     * @response `200` `OpeningResponse` Opening created successfully
     * @response `400` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    openingCreate: (data: OpeningCreateRequest, params: RequestParams = {}) =>
      this.request<OpeningResponse, Error>({
        path: `/v1/opening`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `GET /v2/opening` with filter `{"externalId":{"equals":"..."}}` instead, which supports pagination, filtering, and sorting.
     *
     * @tags Projects:Openings
     * @name GetOpeningsByExternalId
     * @summary Get openings by external ID (DEPRECATED - use GET /v2/opening with filter)
     * @request GET:/v1/opening/external_id/{external_id}
     * @deprecated
     * @secure
     * @response `200` `(OpeningResponse)[]` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningsByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<OpeningResponse[], Error>({
        path: `/v1/opening/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `GET /v2/opening/id/{id}` instead, which supports pagination, filtering, and sorting.
     *
     * @tags Projects:Openings
     * @name GetOpeningById
     * @summary Get opening by ID (DEPRECATED - use GET /v2/opening/id/{id})
     * @request GET:/v1/opening/id/{id}
     * @deprecated
     * @secure
     * @response `200` `OpeningResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningById: (id: string, params: RequestParams = {}) =>
      this.request<OpeningResponse, Error>({
        path: `/v1/opening/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `PATCH /v2/opening/id/{id}` instead, which supports pagination, filtering, and sorting.
     *
     * @tags Projects:Openings
     * @name OpeningIdPartialUpdate
     * @summary Update opening by ID (DEPRECATED - use PATCH /v2/opening/id/{id})
     * @request PATCH:/v1/opening/id/{id}
     * @deprecated
     * @secure
     * @response `200` `OpeningResponse` OK
     * @response `400` `Error`
     * @response `500` `Error`
     */
    openingIdPartialUpdate: (
      id: string,
      data: OpeningUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OpeningResponse, Error>({
        path: `/v1/opening/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description **DEPRECATED**: This endpoint is deprecated and will be removed on or after 2026-08-30. Use `DELETE /v2/opening/id/{id}` instead.
     *
     * @tags Projects:Openings
     * @name DeleteOpeningById
     * @summary Delete opening by ID (DEPRECATED - use DELETE /v2/opening/id/{id})
     * @request DELETE:/v1/opening/id/{id}
     * @deprecated
     * @secure
     * @response `200` `OpeningResponse` Opening deleted successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningById: (id: string, params: RequestParams = {}) =>
      this.request<OpeningResponse, Error>({
        path: `/v1/opening/id/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Opening Prices
     * @name CreateOpeningPrice
     * @summary Create new price for opening
     * @request POST:/v1/opening/{id}/price
     * @secure
     * @response `200` `PriceListItemPriceWithCurrency` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createOpeningPrice: (
      id: string,
      data: CreatePrice,
      params: RequestParams = {},
    ) =>
      this.request<PriceListItemPriceWithCurrency, Error>({
        path: `/v1/opening/${id}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Opening Prices
     * @name GetOpeningPrices
     * @summary Get price intervals for an opening
     * @request GET:/v1/opening/{id}/prices
     * @secure
     * @response `200` `(OpeningPriceByCurrency)[]` Price intervals grouped by currency
     * @response `403` `Error`
     * @response `404` `Error`
     */
    getOpeningPrices: (id: string, params: RequestParams = {}) =>
      this.request<OpeningPriceByCurrency[], Error>({
        path: `/v1/opening/${id}/prices`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Sets opening-specific prices for the given opening. The prices are stored in the project's effective currency, which is derived automatically from the project configuration. Only opening-specific prices can be set via this endpoint. Price list and default prices are managed through the price list endpoints.
     *
     * @tags Pricing:Opening Prices
     * @name PutOpeningPrices
     * @summary Replace opening-specific prices
     * @request PUT:/v1/opening/{id}/prices
     * @secure
     * @response `200` `(OpeningPriceByCurrency)[]` Updated price intervals for the changed currency
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     */
    putOpeningPrices: (
      id: string,
      data: PutOpeningPricesRequest,
      params: RequestParams = {},
    ) =>
      this.request<OpeningPriceByCurrency[], Error>({
        path: `/v1/opening/${id}/prices`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Opening Prices
     * @name GetOpeningsPricesBatch
     * @summary Get prices for multiple openings in one request
     * @request GET:/v1/openings/prices
     * @secure
     * @response `200` `Record<string,(OpeningPriceByCurrency)[]>` Map of openingId → price intervals by currency
     * @response `403` `Error`
     */
    getOpeningsPricesBatch: (
      query: {
        ids: string[];
      },
      params: RequestParams = {},
    ) =>
      this.request<Record<string, OpeningPriceByCurrency[]>, Error>({
        path: `/v1/openings/prices`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of opportunities with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Additional Filters:** - Use `status` to filter by opportunity status - Use `salesChannel` to filter by sales channel **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Opportunities:Opportunities
     * @name GetOpportunities
     * @summary Get all opportunities
     * @request GET:/v1/opportunity
     * @secure
     * @response `200` `(OpportunityResponse)[]` Opportunities retrieved successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunities: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
        /** Filter opportunities by status */
        status?: string;
        /** Filter opportunities by sales channel */
        salesChannel?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<OpportunityResponse[], Error>({
        path: `/v1/opportunity`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Opportunities
     * @name CreateOpportunity
     * @summary Create a new opportunity
     * @request POST:/v1/opportunity
     * @secure
     * @response `200` `OpportunityResponse` Opportunity created successfully
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createOpportunity: (
      data: OpportunityCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OpportunityResponse, Error>({
        path: `/v1/opportunity`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Opportunities
     * @name GetOpportunityById
     * @summary Get a opportunity by ID
     * @request GET:/v1/opportunity/id/{id}
     * @secure
     * @response `200` `OpportunityResponse` Opportunity found
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunityById: (id: string, params: RequestParams = {}) =>
      this.request<OpportunityResponse, Error>({
        path: `/v1/opportunity/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Opportunities
     * @name UpdateOpportunityById
     * @summary Update a opportunity by ID
     * @request PATCH:/v1/opportunity/id/{id}
     * @secure
     * @response `200` `OpportunityResponse` Opportunity updated successfully
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateOpportunityById: (
      id: string,
      data: OpportunityUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OpportunityResponse, Error>({
        path: `/v1/opportunity/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Opportunities
     * @name GetOpportunityByExternalId
     * @summary Get a opportunity by external ID
     * @request GET:/v1/opportunity/external_id/{external_id}
     * @secure
     * @response `200` `(OpportunityResponse)[]` Opportunity found
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunityByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<OpportunityResponse[], Error>({
        path: `/v1/opportunity/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Opportunities
     * @name UpdateOpportunityByExternalId
     * @summary Update a opportunity by external ID
     * @request PATCH:/v1/opportunity/external_id/{external_id}
     * @secure
     * @response `200` `(OpportunityResponse)[]` Opportunity updated successfully
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateOpportunityByExternalId: (
      externalId: string,
      data: OpportunityUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OpportunityResponse[], Error | void>({
        path: `/v1/opportunity/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get other costs with pagination support
     *
     * @tags Finance:Other Costs
     * @name GetOtherCostsPaged
     * @summary Get other costs paged
     * @request GET:/v1/finance/othercost
     * @secure
     * @response `200` `(OtherCostResponse)[]` Get other costs paged
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOtherCostsPaged: (
      query?: {
        /**
         * Limit the amount of entries. Default is 50.
         * @max 10000
         */
        limit?: number;
        /** Offset number used for pagination, i.e 50 would mean to skip the first 50 entries */
        offset?: number;
        /**
         * Filter other costs by project or opportunity id
         * @format uuid
         */
        projectlikeId?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<OtherCostResponse[], Error>({
        path: `/v1/finance/othercost`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new other cost for a project or opportunity
     *
     * @tags Finance:Other Costs
     * @name CreateOtherCost
     * @summary Create a new other cost
     * @request POST:/v1/finance/othercost
     * @secure
     * @response `201` `OtherCostResponse` Other cost created
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createOtherCost: (data: OtherCostRequest, params: RequestParams = {}) =>
      this.request<OtherCostResponse, Error>({
        path: `/v1/finance/othercost`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get a specific other cost by its ID
     *
     * @tags Finance:Other Costs
     * @name GetOtherCostById
     * @summary Get other cost by id
     * @request GET:/v1/finance/othercost/{id}
     * @secure
     * @response `200` `OtherCostResponse` Get other cost by id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOtherCostById: (id: string, params: RequestParams = {}) =>
      this.request<OtherCostResponse, Error>({
        path: `/v1/finance/othercost/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update an existing other cost
     *
     * @tags Finance:Other Costs
     * @name UpdateOtherCost
     * @summary Update other cost by id
     * @request PUT:/v1/finance/othercost/{id}
     * @secure
     * @response `200` `OtherCostResponse` Other cost updated
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateOtherCost: (
      id: string,
      data: OtherCostRequest,
      params: RequestParams = {},
    ) =>
      this.request<OtherCostResponse, Error>({
        path: `/v1/finance/othercost/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete an existing other cost
     *
     * @tags Finance:Other Costs
     * @name DeleteOtherCost
     * @summary Delete other cost by id
     * @request DELETE:/v1/finance/othercost/{id}
     * @secure
     * @response `204` `object`
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOtherCost: (id: string, params: RequestParams = {}) =>
      this.request<object, Error>({
        path: `/v1/finance/othercost/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name GetEmployeeBasicInformation
     * @summary Retrieve employees basic information
     * @request GET:/v1/employee/id/{employee_id}/basic_information
     * @secure
     * @response `200` `EmployeeBasicInformation` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeBasicInformation: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeBasicInformation, void>({
        path: `/v1/employee/id/${employeeId}/basic_information`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name UpdateEmployeeBasicInformation
     * @summary Update employees basic information
     * @request POST:/v1/employee/id/{employee_id}/basic_information
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeBasicInformation: (
      employeeId: string,
      data: EmployeeBasicInformation,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/basic_information`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name GetEmployeeAddress
     * @summary Retrieve employees address
     * @request GET:/v1/employee/id/{employee_id}/address
     * @secure
     * @response `200` `EmployeeAddress` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeAddress: (employeeId: string, params: RequestParams = {}) =>
      this.request<EmployeeAddress, void>({
        path: `/v1/employee/id/${employeeId}/address`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name UpdateEmployeeAddress
     * @summary Update employees address
     * @request POST:/v1/employee/id/{employee_id}/address
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeAddress: (
      employeeId: string,
      data: EmployeeAddress,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/address`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name GetEmployeeEmergencyContact
     * @summary Retrieve employees emergency contact
     * @request GET:/v1/employee/id/{employee_id}/emergency_contact
     * @secure
     * @response `200` `EmployeeEmergencyContact` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeEmergencyContact: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeEmergencyContact, void>({
        path: `/v1/employee/id/${employeeId}/emergency_contact`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name UpdateEmployeeEmergencyContact
     * @summary Update employees emergency contact
     * @request POST:/v1/employee/id/{employee_id}/emergency_contact
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeEmergencyContact: (
      employeeId: string,
      data: EmployeeEmergencyContact,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/emergency_contact`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name GetEmployeeMedicalInformation
     * @summary Retrieve employees medical information
     * @request GET:/v1/employee/id/{employee_id}/medical_information
     * @secure
     * @response `200` `EmployeeMedicalInformation` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeMedicalInformation: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeMedicalInformation, void>({
        path: `/v1/employee/id/${employeeId}/medical_information`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name UpdateEmployeeMedicalInformation
     * @summary Update employees medical information
     * @request POST:/v1/employee/id/{employee_id}/medical_information
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeMedicalInformation: (
      employeeId: string,
      data: EmployeeMedicalInformation,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/medical_information`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name GetEmployeeOtherHrInformation
     * @summary Get employee other HR information
     * @request GET:/v1/employee/id/{employee_id}/other_hr_information
     * @secure
     * @response `200` `EmployeeOtherInformation` Successful operation
     * @response `400` `void` Bad request
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeOtherHrInformation: (
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeOtherInformation, void>({
        path: `/v1/employee/id/${employeeId}/other_hr_information`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Personal Information
     * @name UpdateEmployeeOtherHrInformation
     * @summary Update employee other HR information
     * @request POST:/v1/employee/id/{employee_id}/other_hr_information
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeOtherHrInformation: (
      employeeId: string,
      data: EmployeeOtherInformation,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/other_hr_information`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
 * No description
 *
 * @tags Pricing:Price Lists
 * @name GetPriceLists
 * @summary List all named price lists
 * @request GET:/v1/pricelist
 * @secure
 * @response `200` `{
    data?: (PriceList)[],

}` List of price lists
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getPriceLists: (
      query?: {
        /** Filter price lists by currency code */
        currencyCode?: string;
        /**
         * Include archived price lists in the response
         * @default false
         */
        includeArchived?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: PriceList[];
        },
        Error
      >({
        path: `/v1/pricelist`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name CreatePriceList
     * @summary Create a new price list
     * @request POST:/v1/pricelist
     * @secure
     * @response `201` `PriceList` Price list created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `409` `void` Conflict
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    createPriceList: (
      data: {
        name: string;
        currencyCode: string;
        priceListItems?: PriceListItemCreate[];
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceList, Error | void>({
        path: `/v1/pricelist`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name GetPriceListById
     * @summary Get price list by ID
     * @request GET:/v1/pricelist/id/{id}
     * @secure
     * @response `200` `PriceList` Price list details
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getPriceListById: (id: string, params: RequestParams = {}) =>
      this.request<PriceList, Error>({
        path: `/v1/pricelist/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name UpdatePriceListById
     * @summary Update price list
     * @request PATCH:/v1/pricelist/id/{id}
     * @secure
     * @response `200` `PriceList` Price list updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `void` Conflict
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    updatePriceListById: (
      id: string,
      data: {
        name: string;
        currencyCode: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceList, Error | void>({
        path: `/v1/pricelist/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name ReplacePriceListById
     * @summary Replace price list with new content
     * @request PUT:/v1/pricelist/id/{id}
     * @secure
     * @response `200` `PriceList` Price list replaced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    replacePriceListById: (
      id: string,
      data: {
        name: string;
        currencyCode: string;
        priceListItems?: {
          /** @format uuid */
          id?: string;
          /** @format uuid */
          roleId?: string | null;
          /** @format uuid */
          openingId?: string | null;
          /** @format uuid */
          taskId?: string | null;
          /** @format uuid */
          regionId?: string | null;
          /** @format uuid */
          seniorityId?: string | null;
          prices?: {
            /** @format uuid */
            id?: string;
            price: number;
            /** @format date */
            startDate?: string | null;
          }[];
        }[];
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceList, Error>({
        path: `/v1/pricelist/id/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name DeletePriceListById
     * @summary Delete price list
     * @request DELETE:/v1/pricelist/id/{id}
     * @secure
     * @response `204` `void` Price list deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deletePriceListById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/pricelist/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name UpsertPriceListItem
     * @summary Upsert price list item
     * @request POST:/v1/pricelist/id/{id}/price
     * @secure
     * @response `200` `PriceListItem` Price list item updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    upsertPriceListItem: (
      id: string,
      data: {
        /** @format uuid */
        roleId?: string | null;
        /** @format uuid */
        openingId?: string | null;
        /** @format uuid */
        taskId?: string | null;
        /** @format uuid */
        regionId?: string | null;
        /** @format uuid */
        seniorityId?: string | null;
        price: number;
        /** @format date */
        startDate?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceListItem, Error>({
        path: `/v1/pricelist/id/${id}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name ReplacePriceListItemById
     * @summary Replace price list item
     * @request PUT:/v1/pricelist/id/{id}/items/{itemId}
     * @secure
     * @response `200` `PriceListItem` Price list item replaced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    replacePriceListItemById: (
      id: string,
      itemId: string,
      data: {
        /** @format uuid */
        roleId?: string | null;
        /** @format uuid */
        openingId?: string | null;
        /** @format uuid */
        taskId?: string | null;
        /** @format uuid */
        regionId?: string | null;
        /** @format uuid */
        seniorityId?: string | null;
        prices?: PriceListItemPriceUpdate[];
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceListItem, Error>({
        path: `/v1/pricelist/id/${id}/items/${itemId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name ReplacePriceListItemPriceById
     * @summary Replace price list item price
     * @request PUT:/v1/pricelist/prices/{priceId}
     * @secure
     * @response `200` `PriceListItemPrice` Price replaced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `422` `Error` Unprocessable Entity
     * @response `500` `Error`
     */
    replacePriceListItemPriceById: (
      priceId: string,
      data: {
        price: number;
        /** @format date */
        startDate?: string | null;
      },
      params: RequestParams = {},
    ) =>
      this.request<PriceListItemPrice, Error>({
        path: `/v1/pricelist/prices/${priceId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name DeletePriceListItemPriceById
     * @summary Delete price
     * @request DELETE:/v1/pricelist/prices/{priceId}
     * @secure
     * @response `204` `void` Price deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deletePriceListItemPriceById: (
      priceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/pricelist/prices/${priceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name DeletePriceListItemById
     * @summary Delete price list item
     * @request DELETE:/v1/pricelist/items/{itemId}
     * @secure
     * @response `204` `void` Price list item deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deletePriceListItemById: (itemId: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/pricelist/items/${itemId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name ArchivePriceListById
     * @summary Archive a price list
     * @request POST:/v1/pricelist/id/{id}/archive
     * @secure
     * @response `200` `PriceList` Price list archived successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    archivePriceListById: (id: string, params: RequestParams = {}) =>
      this.request<PriceList, Error>({
        path: `/v1/pricelist/id/${id}/archive`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Price Lists
     * @name UnarchivePriceListById
     * @summary Unarchive a price list
     * @request POST:/v1/pricelist/id/{id}/unarchive
     * @secure
     * @response `200` `PriceList` Price list unarchived successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    unarchivePriceListById: (id: string, params: RequestParams = {}) =>
      this.request<PriceList, Error>({
        path: `/v1/pricelist/id/${id}/unarchive`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Pricing:Price Lists
 * @name GetDefaultPriceListByCurrency
 * @summary Get all default price list items and prices for a currency
 * @request GET:/v1/pricelist/default/{currencyCode}
 * @secure
 * @response `200` `{
    data?: (PriceListItem)[],

}` List of default price list items and prices for the currency
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getDefaultPriceListByCurrency: (
      currencyCode: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: PriceListItem[];
        },
        Error
      >({
        path: `/v1/pricelist/default/${currencyCode}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Get all default price list items and prices across all currencies matching the specified roleId, seniorityId, and regionId combination. All parameters are optional and can be empty.
 *
 * @tags Pricing:Price Lists
 * @name GetDefaultPriceListItemsByCriteria
 * @summary Get all default price list items and prices across currencies by criteria
 * @request GET:/v1/pricelist/default/items
 * @secure
 * @response `200` `{
    data?: (PriceListItemWithCurrency)[],

}` List of default price list items and prices across currencies
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getDefaultPriceListItemsByCriteria: (
      query?: {
        /**
         * Filter by role ID
         * @format uuid
         */
        roleId?: string;
        /**
         * Filter by seniority ID
         * @format uuid
         */
        seniorityId?: string;
        /**
         * Filter by region ID
         * @format uuid
         */
        regionId?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: PriceListItemWithCurrency[];
        },
        Error
      >({
        path: `/v1/pricelist/default/items`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Creates or updates multiple price list items across different currencies in default price lists. Each item can have a different currency code. If an item with the same criteria (roleId, regionId, seniorityId) exists in the same currency's default price list, it will be updated; otherwise, a new item will be created.
 *
 * @tags Pricing:Price Lists
 * @name UpsertDefaultPriceListItems
 * @summary Upsert multiple price list items in default price lists
 * @request PUT:/v1/pricelist/default/items
 * @secure
 * @response `200` `{
    data?: (PriceListItem)[],

}` Price list items upserted successfully
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `422` `Error` Unprocessable Entity
 * @response `500` `Error`
 */
    upsertDefaultPriceListItems: (
      data: {
        items: DefaultPriceListItemWithCurrency[];
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: PriceListItem[];
        },
        Error
      >({
        path: `/v1/pricelist/default/items`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of projects with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (1-1000). If not specified, returns all results. - Use `offset` to skip a number of results for pagination
     *
     * @tags Projects:Projects
     * @name GetProjects
     * @summary Get all projects
     * @request GET:/v1/project
     * @secure
     * @response `200` `(ProjectResponse)[]` Projects retrieved successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjects: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
        /** Filter projects by stage */
        projectStage?: "STAGING" | "ACTIVE" | "ENDED" | "CLOSED";
      },
      params: RequestParams = {},
    ) =>
      this.request<ProjectResponse[], Error>({
        path: `/v1/project`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name CreateProject
     * @summary Create a new project
     * @request POST:/v1/project
     * @secure
     * @response `200` `ProjectResponse` Project created successfully
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createProject: (data: ProjectCreateRequest, params: RequestParams = {}) =>
      this.request<ProjectResponse, Error>({
        path: `/v1/project`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name GetProjectById
     * @summary Get a project by ID
     * @request GET:/v1/project/id/{id}
     * @secure
     * @response `200` `ProjectResponse` Project found
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectById: (id: string, params: RequestParams = {}) =>
      this.request<ProjectResponse, Error>({
        path: `/v1/project/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name UpdateProjectById
     * @summary Update a project by ID
     * @request PATCH:/v1/project/id/{id}
     * @secure
     * @response `200` `ProjectResponse` Project updated successfully
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateProjectById: (
      id: string,
      data: ProjectUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ProjectResponse, Error>({
        path: `/v1/project/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name DeleteProjectById
     * @summary Delete a project by ID
     * @request DELETE:/v1/project/id/{id}
     * @secure
     * @response `200` `ProjectResponse` Project deleted successfully
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteProjectById: (id: string, params: RequestParams = {}) =>
      this.request<ProjectResponse, Error>({
        path: `/v1/project/id/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the tasks scoped to the given project. When `includeTemplates=true` is passed, also returns global task templates (rows with no project assignment) so callers can render the V1-style "Active / Available" split — see `parentTaskId` on the response to dedupe templates that have already been copied onto the project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTasks
     * @summary Get all tasks for a project
     * @request GET:/v1/project/id/{id}/task
     * @secure
     * @response `200` `(TaskResponse)[]` Tasks retrieved successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTasks: (
      id: string,
      query?: {
        /**
         * When true, the response also includes global task templates
         * (tasks with no project assignment). Defaults to false so legacy
         * callers see the original project-only set.
         * @default false
         */
        includeTemplates?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TaskResponse[], Error>({
        path: `/v1/project/id/${id}/task`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name CreateProjectTask
     * @request POST:/v1/project/id/{id}/task
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task created
     */
    createProjectTask: (
      id: string,
      data: CreateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/id/${id}/task`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name GetProjectByExternalId
     * @summary Get a project by external ID
     * @request GET:/v1/project/external_id/{external_id}
     * @secure
     * @response `200` `(ProjectResponse)[]` Project found
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<ProjectResponse[], Error>({
        path: `/v1/project/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name UpdateProjectByExternalId
     * @summary Update a project by external ID
     * @request PATCH:/v1/project/external_id/{external_id}
     * @secure
     * @response `200` `(ProjectResponse)[]` Project updated successfully
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateProjectByExternalId: (
      externalId: string,
      data: ProjectUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ProjectResponse[], Error | void>({
        path: `/v1/project/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name GetProjectTasksByExternalId
     * @request GET:/v1/project/external_id/{external_id}/task
     * @secure
     * @response `200` `(TaskResponse)[]` Tasks retrieved successfully
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTasksByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponse[], Error>({
        path: `/v1/project/external_id/${externalId}/task`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name CreateProjectTaskByExternalId
     * @request POST:/v1/project/external_id/{external_id}/task
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task created
     */
    createProjectTaskByExternalId: (
      externalId: string,
      data: CreateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/external_id/${externalId}/task`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskById
     * @request PATCH:/v1/project/id/{id}/task/id/{task_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task updated
     */
    updateProjectTaskById: (
      id: string,
      taskId: string,
      data: UpdateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskById
     * @request DELETE:/v1/project/id/{id}/task/id/{task_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task deleted
     */
    deleteProjectTaskById: (
      id: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskByProjectIdAndTaskExternalId
     * @request PATCH:/v1/project/id/{id}/task/external_id/{task_external_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task updated
     */
    updateProjectTaskByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      data: UpdateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskByProjectIdAndTaskExternalId
     * @request DELETE:/v1/project/id/{id}/task/external_id/{task_external_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task deleted
     */
    deleteProjectTaskByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskByExternalId
     * @request PATCH:/v1/project/external_id/{external_id}/task/id/{task_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task updated
     */
    updateProjectTaskByExternalId: (
      externalId: string,
      taskId: string,
      data: UpdateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskByExternalId
     * @request DELETE:/v1/project/external_id/{external_id}/task/id/{task_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task deleted
     */
    deleteProjectTaskByExternalId: (
      externalId: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskByProjectExternalIdAndTaskExternalId
     * @request PATCH:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task updated
     */
    updateProjectTaskByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      data: UpdateTaskRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskByProjectExternalIdAndTaskExternalId
     * @request DELETE:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}
     * @secure
     * @response `200` `TaskResponseWithoutPrices` Task deleted
     */
    deleteProjectTaskByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskResponseWithoutPrices, any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name GetPriceListItemsByTaskId
     * @request GET:/v1/project/id/{id}/task/id/{task_id}/price
     * @secure
     * @response `200` `void` Successful response
     */
    getPriceListItemsByTaskId: (
      id: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}/price`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name CreateProjectTaskPriceById
     * @request POST:/v1/project/id/{id}/task/id/{task_id}/price
     * @secure
     * @response `200` `TaskPriceResponse` Task price created
     */
    createProjectTaskPriceById: (
      id: string,
      taskId: string,
      data: CreateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name GetPriceListItemsByTaskExternalId
     * @request GET:/v1/project/external_id/{external_id}/task/id/{task_id}/price
     * @secure
     * @response `200` `(TaskPriceResponse)[]` Prices retreived successfully
     */
    getPriceListItemsByTaskExternalId: (
      externalId: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse[], any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/price`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name CreateProjectTaskPriceByExternalId
     * @request POST:/v1/project/external_id/{external_id}/task/id/{task_id}/price
     * @secure
     * @response `200` `TaskPriceResponse` Price created
     */
    createProjectTaskPriceByExternalId: (
      externalId: string,
      taskId: string,
      data: CreateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name GetPriceListItemsByProjectExternalIdAndTaskExternalId
     * @request GET:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/price
     * @secure
     * @response `200` `(TaskPriceResponse)[]` Prices retreived successfully
     */
    getPriceListItemsByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse[], any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/price`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name CreateProjectTaskPriceByProjectExternalIdAndTaskExternalId
     * @request POST:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/price
     * @secure
     * @response `200` `TaskPriceResponse` Price created
     */
    createProjectTaskPriceByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      data: CreateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name GetPriceListItemsByProjectIdAndTaskExternalId
     * @request GET:/v1/project/id/{id}/task/external_id/{task_external_id}/price
     * @secure
     * @response `200` `(TaskPriceResponse)[]` Prices retreived successfully
     */
    getPriceListItemsByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse[], any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/price`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name CreateProjectTaskPriceByProjectIdAndTaskExternalId
     * @request POST:/v1/project/id/{id}/task/external_id/{task_external_id}/price
     * @secure
     * @response `200` `TaskPriceResponse` Price created
     */
    createProjectTaskPriceByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      data: CreateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/price`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name UpdateProjectTaskPriceById
     * @request PATCH:/v1/project/id/{id}/task/id/{task_id}/price/{price_id}
     * @secure
     * @response `200` `TaskPriceResponse` Price updated
     */
    updateProjectTaskPriceById: (
      id: string,
      taskId: string,
      priceId: string,
      data: UpdateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}/price/${priceId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name DeleteProjectTaskPriceById
     * @request DELETE:/v1/project/id/{id}/task/id/{task_id}/price/{price_id}
     * @secure
     * @response `200` `void` Price deleted
     */
    deleteProjectTaskPriceById: (
      id: string,
      taskId: string,
      priceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/v1/project/id/${id}/task/id/${taskId}/price/${priceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name UpdateProjectTaskPriceByExternalId
     * @request PATCH:/v1/project/external_id/{external_id}/task/id/{task_id}/price/{price_id}
     * @secure
     * @response `200` `TaskPriceResponse` Price updated
     */
    updateProjectTaskPriceByExternalId: (
      externalId: string,
      taskId: string,
      priceId: string,
      data: UpdateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/price/${priceId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name DeletePriceListItemPriceByExternalId
     * @request DELETE:/v1/project/external_id/{external_id}/task/id/{task_id}/price/{price_id}
     * @secure
     * @response `200` `void` Price deleted
     */
    deletePriceListItemPriceByExternalId: (
      externalId: string,
      taskId: string,
      priceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/price/${priceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name UpdateProjectTaskPriceByProjectExternalIdAndTaskExternalId
     * @request PATCH:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/price/{price_id}
     * @secure
     * @response `200` `TaskPriceResponse` Price updated
     */
    updateProjectTaskPriceByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      priceId: string,
      data: UpdateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/price/${priceId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name DeletePriceListItemPriceByProjectExternalIdAndTaskExternalId
     * @request DELETE:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/price/{price_id}
     * @secure
     * @response `200` `void` Price deleted
     */
    deletePriceListItemPriceByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      priceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/price/${priceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name UpdateProjectTaskPriceByProjectIdAndTaskExternalId
     * @request PATCH:/v1/project/id/{id}/task/external_id/{task_external_id}/price/{price_id}
     * @secure
     * @response `200` `TaskPriceResponse` Price updated
     */
    updateProjectTaskPriceByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      priceId: string,
      data: UpdateTaskPriceRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskPriceResponse, any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/price/${priceId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Pricing:Task Prices
     * @name DeletePriceListItemPriceByProjectIdAndTaskExternalId
     * @request DELETE:/v1/project/id/{id}/task/external_id/{task_external_id}/price/{price_id}
     * @secure
     * @response `200` `void` Price deleted
     */
    deletePriceListItemPriceByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      priceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, any>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/price/${priceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:Projects
     * @name SelectProjectPriceList
     * @summary Select a price list for a project
     * @request POST:/v1/project/id/{id}/pricelist
     * @secure
     * @response `200` `ProjectResponse` Price list selected successfully
     * @response `400` `void` Bad Request
     * @response `401` `void` Unauthorized
     * @response `403` `void` Forbidden
     * @response `404` `void` Not Found
     * @response `422` `void` Unprocessable Entity
     * @response `500` `void` Internal Server Error
     */
    selectProjectPriceList: (
      id: string,
      data: {
        /**
         * The ID of the price list to select for the project
         * @format uuid
         */
        priceListId: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<ProjectResponse, void>({
        path: `/v1/project/id/${id}/pricelist`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the financial settings for a specific opportunity.
     *
     * @tags Opportunities:Settings
     * @name GetOpportunitySettings
     * @summary Get opportunity settings
     * @request GET:/v1/opportunity/id/{id}/settings
     * @secure
     * @response `200` `ProjectSettingsResponse` Successfully retrieved opportunity settings.
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpportunitySettings: (id: string, params: RequestParams = {}) =>
      this.request<ProjectSettingsResponse, Error>({
        path: `/v1/opportunity/id/${id}/settings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the financial settings for a specific opportunity.
     *
     * @tags Opportunities:Settings
     * @name PatchOpportunitySettings
     * @summary Update opportunity settings
     * @request PATCH:/v1/opportunity/id/{id}/settings
     * @secure
     * @response `200` `ProjectSettingsResponse` Successfully updated opportunity settings.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    patchOpportunitySettings: (
      id: string,
      data: ProjectSettingsUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ProjectSettingsResponse, Error>({
        path: `/v1/opportunity/id/${id}/settings`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the financial settings for a specific project.
     *
     * @tags Projects:Settings
     * @name GetProjectSettings
     * @summary Get project settings
     * @request GET:/v1/project/id/{id}/settings
     * @secure
     * @response `200` `ProjectSettingsResponse` Successfully retrieved project settings.
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectSettings: (id: string, params: RequestParams = {}) =>
      this.request<ProjectSettingsResponse, Error>({
        path: `/v1/project/id/${id}/settings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the financial settings for a specific project.
     *
     * @tags Projects:Settings
     * @name PatchProjectSettings
     * @summary Update project settings
     * @request PATCH:/v1/project/id/{id}/settings
     * @secure
     * @response `200` `ProjectSettingsResponse` Successfully updated project settings.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    patchProjectSettings: (
      id: string,
      data: ProjectSettingsUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ProjectSettingsResponse, Error>({
        path: `/v1/project/id/${id}/settings`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new revenue recognition entry for a project or opportunity. Revenue recognition entries track the amount of revenue recognized for a specific project in a given month. This is used for financial reporting and helps track project profitability over time according to accounting standards. **Required fields:** - `projectlikeId`: The project or opportunity this entry belongs to - `month`: The month for revenue recognition (must be first day of month) - `recognizedRevenue`: Amount of revenue recognized in project's currency - `comment`: Explanation or justification for this recognition - `valuationDate`: When this valuation was performed **Important constraints:** - Only one revenue recognition entry can exist per project per month - The `month` field must be the first day of the month (YYYY-MM-01 format) - Once locked (`isLocked: true`), entries cannot be modified or deleted - The `lastUpdatedBy` field is automatically set to the current user and updated on modifications **Use cases:** - Recording monthly revenue recognition for fixed-price projects - Tracking percentage-of-completion revenue - Maintaining audit trail for financial reporting
     *
     * @tags Finance:Revenue Recognition
     * @name CreateRevenueRecognition
     * @summary Create revenue recognition entry
     * @request POST:/v1/revenue_recognition
     * @secure
     * @response `200` `RevenueRecognitionResponse` Revenue recognition entry created successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createRevenueRecognition: (
      data: RevenueRecognitionCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<RevenueRecognitionResponse, Error>({
        path: `/v1/revenue_recognition`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a single revenue recognition entry by its internal UUID. Returns the complete entry details including all calculation fields and audit information. **Use cases:** - Viewing details of a specific revenue recognition entry - Auditing revenue recognition history - Retrieving entry before updating
     *
     * @tags Finance:Revenue Recognition
     * @name GetRevenueRecognitionById
     * @summary Get revenue recognition entry by ID
     * @request GET:/v1/revenue_recognition/id/{id}
     * @secure
     * @response `200` `RevenueRecognitionResponse` Revenue recognition entry found
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getRevenueRecognitionById: (id: string, params: RequestParams = {}) =>
      this.request<RevenueRecognitionResponse, Error>({
        path: `/v1/revenue_recognition/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partially update a revenue recognition entry by its internal UUID. Only include the fields you want to update. Omitted fields will retain their current values. **Important restrictions:** - Cannot update entries where `isLocked: true`. Unlock the entry first by setting `isLocked: false`. - Changing the `month` field may cause a conflict if another entry exists for that month. - The `lastUpdatedBy` field is automatically updated to the current user on each modification. **Use cases:** - Correcting revenue recognition amounts - Adding or updating calculation fields - Locking entries to prevent further changes - Updating comments for audit trail
     *
     * @tags Finance:Revenue Recognition
     * @name UpdateRevenueRecognitionById
     * @summary Update revenue recognition entry by ID
     * @request PATCH:/v1/revenue_recognition/id/{id}
     * @secure
     * @response `200` `RevenueRecognitionResponse` Revenue recognition entry updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateRevenueRecognitionById: (
      id: string,
      data: RevenueRecognitionUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<RevenueRecognitionResponse, Error>({
        path: `/v1/revenue_recognition/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a revenue recognition entry by its internal UUID. **Important restrictions:** - Cannot delete entries where `isLocked: true`. Unlock the entry first by setting `isLocked: false`. - This operation is permanent and cannot be undone. **Use cases:** - Removing incorrect or duplicate entries - Cleaning up test data **Note:** For finalized financial data, consider locking entries instead of deleting them to maintain audit trail.
     *
     * @tags Finance:Revenue Recognition
     * @name DeleteRevenueRecognitionById
     * @summary Delete revenue recognition entry by ID
     * @request DELETE:/v1/revenue_recognition/id/{id}
     * @secure
     * @response `200` `RevenueRecognitionDeleteResponse` Revenue recognition entry deleted successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteRevenueRecognitionById: (id: string, params: RequestParams = {}) =>
      this.request<RevenueRecognitionDeleteResponse, Error>({
        path: `/v1/revenue_recognition/id/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve all revenue recognition entries for a specific project or opportunity. Returns a list of all revenue recognition entries associated with the given projectlike ID, ordered by month (most recent first). This is useful for viewing the complete revenue recognition history for a project. **Use cases:** - Displaying revenue recognition timeline in project financial views - Generating revenue recognition reports - Analyzing project profitability over time - Preparing for financial audits
 *
 * @tags Finance:Revenue Recognition
 * @name GetRevenueRecognitionsByProjectlikeId
 * @summary Get revenue recognition entries by projectlike ID
 * @request GET:/v1/revenue_recognition/projectlike/{projectlike_id}
 * @secure
 * @response `200` `{
    data?: (RevenueRecognitionResponse)[],

}` List of revenue recognition entries for the project
 * @response `400` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getRevenueRecognitionsByProjectlikeId: (
      projectlikeId: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: RevenueRecognitionResponse[];
        },
        Error
      >({
        path: `/v1/revenue_recognition/projectlike/${projectlikeId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve all revenue recognition entries for a project or opportunity using its external ID. External IDs are user-defined identifiers that allow integration with external systems. This endpoint is useful when you need to look up revenue recognition entries using your own system's identifier rather than Agileday's internal UUID. The endpoint first resolves the external ID to the internal projectlike UUID, then returns all revenue recognition entries for that project, ordered by month (most recent first). **Use cases:** - Integration with external financial systems - Automated reporting using external project identifiers - Syncing revenue recognition data with ERP systems
 *
 * @tags Finance:Revenue Recognition
 * @name GetRevenueRecognitionsByProjectlikeExternalId
 * @summary Get revenue recognition entries by projectlike external ID
 * @request GET:/v1/revenue_recognition/projectlike/external_id/{projectlike_external_id}
 * @secure
 * @response `200` `{
    data?: (RevenueRecognitionResponse)[],

}` List of revenue recognition entries for the project
 * @response `400` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getRevenueRecognitionsByProjectlikeExternalId: (
      projectlikeExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: RevenueRecognitionResponse[];
        },
        Error
      >({
        path: `/v1/revenue_recognition/projectlike/external_id/${projectlikeExternalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve a complete monthly timeline of revenue recognition for a project. Returns monthly data from the first recognized revenue month to the last, filling any gaps with zero values. Each month includes: - Monthly recognized revenue amount - Cumulative revenue from project start - Whether the data is forecasted or user-entered **Use cases:** - Displaying revenue recognition charts and timelines - Analyzing revenue trends over time - Financial reporting and forecasting
 *
 * @tags Finance:Revenue Recognition
 * @name GetMonthlyRevenueRecognitionByProjectlikeId
 * @summary Get monthly revenue recognition timeline by projectlike ID
 * @request GET:/v1/revenue_recognition/projectlike/{projectlike_id}/monthly
 * @secure
 * @response `200` `{
    data?: (MonthlyRevenueRecognitionResponse)[],

}` Monthly revenue recognition timeline
 * @response `400` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getMonthlyRevenueRecognitionByProjectlikeId: (
      projectlikeId: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: MonthlyRevenueRecognitionResponse[];
        },
        Error
      >({
        path: `/v1/revenue_recognition/projectlike/${projectlikeId}/monthly`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full revenue recognition forecast table data with summary. Includes target deal size, recognized/remaining revenue, monthly forecasted costs, readiness levels, cumulative calculated revenue, warranty period information, and scheduled fees for the project. **Formats:** - Omit `format` (or set to anything other than `xlsx`) for a JSON response. - Set `format=xlsx` to download an XLSX file with one row per metric and one column per month.
     *
     * @tags Finance:Revenue Recognition
     * @name GetRevenueRecognitionForecast
     * @summary Get revenue recognition forecast for a project
     * @request GET:/v1/revenue_recognition/projectlike/{projectlike_id}/forecast
     * @secure
     * @response `200` `RevenueRecognitionForecastResponse` Revenue recognition forecast data
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getRevenueRecognitionForecast: (
      projectlikeId: string,
      query?: {
        /** Set to "xlsx" to download an XLSX file instead of JSON. */
        format?: "xlsx";
      },
      params: RequestParams = {},
    ) =>
      this.request<RevenueRecognitionForecastResponse, Error>({
        path: `/v1/revenue_recognition/projectlike/${projectlikeId}/forecast`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the warranty period configuration for the given project. Returns null values for both fields when no warranty period is configured.
     *
     * @tags Finance:Revenue Recognition
     * @name GetWarrantyPeriodByProjectlikeId
     * @summary Get warranty period for a project
     * @request GET:/v1/revenue_recognition/projectlike/{projectlike_id}/warranty
     * @secure
     * @response `200` `WarrantyPeriodResponse` Warranty period data
     * @response `403` `void` Forbidden
     * @response `404` `void` Project not found
     * @response `500` `void` Internal server error
     */
    getWarrantyPeriodByProjectlikeId: (
      projectlikeId: string,
      params: RequestParams = {},
    ) =>
      this.request<WarrantyPeriodResponse, void>({
        path: `/v1/revenue_recognition/projectlike/${projectlikeId}/warranty`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates or updates the warranty period configuration for the given project. Supports partial updates — only specified fields are modified. Both warrantyPeriodEndDate and warrantyPeriodAmount must be present or absent together. Setting both to null disables the warranty period.
     *
     * @tags Finance:Revenue Recognition
     * @name UpdateWarrantyPeriodByProjectlikeId
     * @summary Update warranty period for a project
     * @request PATCH:/v1/revenue_recognition/projectlike/{projectlike_id}/warranty
     * @secure
     * @response `200` `WarrantyPeriodResponse` Updated warranty period data
     * @response `400` `void` Validation error. Possible causes: too many decimal places for currency, negative amount, or date and amount not both present/absent together.
     * @response `403` `void` Forbidden
     * @response `404` `void` Project not found
     * @response `500` `void` Internal server error
     */
    updateWarrantyPeriodByProjectlikeId: (
      projectlikeId: string,
      data: WarrantyPeriodUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<WarrantyPeriodResponse, void>({
        path: `/v1/revenue_recognition/projectlike/${projectlikeId}/warranty`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of commercial roles with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Core Data:Roles
     * @name GetCommercialRoles
     * @summary Read all commercial roles
     * @request GET:/v1/role
     * @secure
     * @response `200` `(CommercialRoleResponse)[]` OK
     * @response `500` `Error`
     */
    getCommercialRoles: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<CommercialRoleResponse[], Error>({
        path: `/v1/role`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Roles
     * @name GetCommercialRolesById
     * @summary Read a commercial role by ID
     * @request GET:/v1/role/id/{id}
     * @secure
     * @response `200` `CommercialRoleResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCommercialRolesById: (id: string, params: RequestParams = {}) =>
      this.request<CommercialRoleResponse, Error>({
        path: `/v1/role/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Salary
     * @name GetEmployeeSalaries
     * @summary Get employees salaries
     * @request GET:/v1/employee/id/{employee_id}/salary
     * @secure
     * @response `200` `(EmployeeSalary)[]` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    getEmployeeSalaries: (employeeId: string, params: RequestParams = {}) =>
      this.request<EmployeeSalary[], void>({
        path: `/v1/employee/id/${employeeId}/salary`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Salary
     * @name CreateEmployeeSalary
     * @summary Create employees salary
     * @request POST:/v1/employee/id/{employee_id}/salary
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    createEmployeeSalary: (
      employeeId: string,
      data: EmployeeSalaryCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/salary`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Salary
     * @name GetEmployeeSalary
     * @summary Retrieve employees salary
     * @request GET:/v1/employee/id/{employee_id}/salary/{salary_id}
     * @secure
     * @response `200` `EmployeeSalary` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `404` `void` Not found - Salary not found
     * @response `500` `void` Server error
     */
    getEmployeeSalary: (
      employeeId: string,
      salaryId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeSalary, void>({
        path: `/v1/employee/id/${employeeId}/salary/${salaryId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Salary
     * @name UpdateEmployeeSalary
     * @summary Update employees salary
     * @request PATCH:/v1/employee/id/{employee_id}/salary/{salary_id}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    updateEmployeeSalary: (
      employeeId: string,
      salaryId: string,
      data: EmployeeSalaryUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/salary/${salaryId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags HR:Salary
     * @name DeleteEmployeeSalary
     * @summary Delete employees salary
     * @request DELETE:/v1/employee/id/{employee_id}/salary/{salary_id}
     * @secure
     * @response `204` `void` Successful operation
     * @response `400` `void` Bad request - Invalid request format
     * @response `403` `void` Forbidden - User does not have permission to access this endpoint
     * @response `500` `void` Server error
     */
    deleteEmployeeSalary: (
      employeeId: string,
      salaryId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, void>({
        path: `/v1/employee/id/${employeeId}/salary/${salaryId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Create a new scheduled fee for a project or opportunity. Scheduled fees are planned billing milestones that can be associated with either fixed-price or time & materials billing models. They appear in the billing view and can be converted to invoice items when ready to bill. **Required fields:** - `projectlikeId`: The project or opportunity this fee belongs to - `commercialModel`: Either TIME_MATERIALS or FIXED_PRICE - `date`: When the fee is scheduled - `name`: Display name for the fee - `amount`: Fee amount in the project's currency
     *
     * @tags Finance:Scheduled Fees
     * @name CreateScheduledFee
     * @summary Create scheduled fee
     * @request POST:/v1/scheduled_fee
     * @secure
     * @response `200` `ScheduledFeeResponse` Scheduled fee created successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createScheduledFee: (
      data: ScheduledFeeCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ScheduledFeeResponse, Error>({
        path: `/v1/scheduled_fee`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a single scheduled fee by its internal UUID. Returns the complete scheduled fee details including its current billing status.
     *
     * @tags Finance:Scheduled Fees
     * @name GetScheduledFeeById
     * @summary Get scheduled fee by ID
     * @request GET:/v1/scheduled_fee/id/{id}
     * @secure
     * @response `200` `ScheduledFeeResponse` Scheduled fee found
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getScheduledFeeById: (id: string, params: RequestParams = {}) =>
      this.request<ScheduledFeeResponse, Error>({
        path: `/v1/scheduled_fee/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partially update a scheduled fee by its internal UUID. Only include the fields you want to update. Omitted fields will retain their current values.
     *
     * @tags Finance:Scheduled Fees
     * @name PatchScheduledFeeById
     * @summary Update scheduled fee by ID
     * @request PATCH:/v1/scheduled_fee/id/{id}
     * @secure
     * @response `200` `ScheduledFeeResponse` Scheduled fee updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchScheduledFeeById: (
      id: string,
      data: ScheduledFeeUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ScheduledFeeResponse, Error>({
        path: `/v1/scheduled_fee/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a scheduled fee by its internal UUID. **Note:** Scheduled fees that have already been billed (associated with an invoice) cannot be deleted. You must first remove the fee from the invoice before deleting.
     *
     * @tags Finance:Scheduled Fees
     * @name DeleteScheduledFeeById
     * @summary Delete scheduled fee by ID
     * @request DELETE:/v1/scheduled_fee/id/{id}
     * @secure
     * @response `200` `ScheduledFeeDeleteResponse` Scheduled fee deleted successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteScheduledFeeById: (id: string, params: RequestParams = {}) =>
      this.request<ScheduledFeeDeleteResponse, Error>({
        path: `/v1/scheduled_fee/id/${id}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a single scheduled fee by its external ID. External IDs are user-defined identifiers that allow integration with external systems. This endpoint is useful when you need to look up a scheduled fee using your own system's identifier rather than Agileday's internal UUID.
     *
     * @tags Finance:Scheduled Fees
     * @name GetScheduledFeeByExternalId
     * @summary Get scheduled fee by external ID
     * @request GET:/v1/scheduled_fee/external_id/{external_id}
     * @secure
     * @response `200` `ScheduledFeeResponse` Scheduled fee found
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getScheduledFeeByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ScheduledFeeResponse, Error>({
        path: `/v1/scheduled_fee/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partially update a scheduled fee using its external ID. Only include the fields you want to update. Omitted fields will retain their current values. This endpoint is useful for integrations that reference scheduled fees by external system identifiers.
     *
     * @tags Finance:Scheduled Fees
     * @name PatchScheduledFeeByExternalId
     * @summary Update scheduled fee by external ID
     * @request PATCH:/v1/scheduled_fee/external_id/{external_id}
     * @secure
     * @response `200` `ScheduledFeeResponse` Scheduled fee updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchScheduledFeeByExternalId: (
      externalId: string,
      data: ScheduledFeeUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ScheduledFeeResponse, Error>({
        path: `/v1/scheduled_fee/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete a scheduled fee using its external ID. This endpoint is useful for integrations that reference scheduled fees by external system identifiers rather than Agileday's internal UUIDs. **Note:** Scheduled fees that have already been billed cannot be deleted.
     *
     * @tags Finance:Scheduled Fees
     * @name DeleteScheduledFeeByExternalId
     * @summary Delete scheduled fee by external ID
     * @request DELETE:/v1/scheduled_fee/external_id/{external_id}
     * @secure
     * @response `200` `ScheduledFeeDeleteResponse` Scheduled fee deleted successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteScheduledFeeByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<ScheduledFeeDeleteResponse, Error>({
        path: `/v1/scheduled_fee/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve all scheduled fees for a specific project or opportunity. Returns a list of all scheduled fees associated with the given projectlike ID, including both pending and already-billed fees. Results are useful for displaying billing milestones in project views or for billing preparation.
 *
 * @tags Finance:Scheduled Fees
 * @name GetScheduledFeesByProjectlikeId
 * @summary Get scheduled fees by projectlike ID
 * @request GET:/v1/scheduled_fee/projectlike/{projectlike_id}
 * @secure
 * @response `200` `{
    data?: (ScheduledFeeResponse)[],

}` List of scheduled fees for the project
 * @response `400` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getScheduledFeesByProjectlikeId: (
      projectlikeId: string,
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data?: ScheduledFeeResponse[];
        },
        Error
      >({
        path: `/v1/scheduled_fee/projectlike/${projectlikeId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description List all invoice other items that belong to the given invoice. Items include pricing, VAT and unit details resolved from the linked invoice product to allow rendering in billing views.
     *
     * @tags Finance:Scheduled Fees
     * @name GetInvoiceOtherItemsByInvoiceId
     * @summary Get invoice other items by invoice id
     * @request GET:/v1/scheduled_fee/invoice_other_item/invoice/{invoice_id}
     * @secure
     * @response `200` `(InvoiceOtherItemResponse)[]` Invoice other items found
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getInvoiceOtherItemsByInvoiceId: (
      invoiceId: string,
      params: RequestParams = {},
    ) =>
      this.request<InvoiceOtherItemResponse[], Error>({
        path: `/v1/scheduled_fee/invoice_other_item/invoice/${invoiceId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partially update an invoice other item. Only the provided fields will be updated; omitted fields stay unchanged.
     *
     * @tags Finance:Scheduled Fees
     * @name PatchInvoiceOtherItemById
     * @summary Update invoice other item by id
     * @request PATCH:/v1/scheduled_fee/invoice_other_item/id/{id}
     * @secure
     * @response `200` `InvoiceOtherItemResponse` Invoice other item updated
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    patchInvoiceOtherItemById: (
      id: string,
      data: InvoiceOtherItemUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<InvoiceOtherItemResponse, Error>({
        path: `/v1/scheduled_fee/invoice_other_item/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name GetGroups
     * @summary Get groups by filter (SCIM)
     * @request GET:/v1/scim/Groups
     * @secure
     * @response `200` `GroupListResponse` The list of groups
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `500` `ScimError`
     */
    getGroups: (
      query?: {
        /** Number of items per page */
        count?: number;
        /** Start index for pagination */
        startIndex?: number;
        /** Filter for groups, only displayName is supported */
        filter?: string;
        /** Excluded attributes for groups */
        excludedAttributes?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<GroupListResponse, ScimError>({
        path: `/v1/scim/Groups`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name CreateGroup
     * @summary Create a new group (SCIM)
     * @request POST:/v1/scim/Groups
     * @secure
     * @response `201` `GroupResponse` The created group
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `409` `ScimError`
     * @response `500` `ScimError`
     */
    createGroup: (data: GroupCreateRequest, params: RequestParams = {}) =>
      this.request<GroupResponse, ScimError>({
        path: `/v1/scim/Groups`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name GetGroup
     * @summary Get a group by its ID
     * @request GET:/v1/scim/Groups/{id}
     * @secure
     * @response `200` `GroupResponse` The group
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `500` `ScimError`
     */
    getGroup: (id: string, params: RequestParams = {}) =>
      this.request<GroupResponse, ScimError>({
        path: `/v1/scim/Groups/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name PatchGroup
     * @summary Patch a group by its ID
     * @request PATCH:/v1/scim/Groups/{id}
     * @secure
     * @response `204` `void` No content
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `500` `ScimError`
     */
    patchGroup: (
      id: string,
      data: GroupPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<void, ScimError>({
        path: `/v1/scim/Groups/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name DeleteGroup
     * @summary Delete a group by its ID
     * @request DELETE:/v1/scim/Groups/{id}
     * @secure
     * @response `204` `void` No content
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `500` `ScimError`
     */
    deleteGroup: (id: string, params: RequestParams = {}) =>
      this.request<void, ScimError>({
        path: `/v1/scim/Groups/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name GetUsers
     * @summary Get users by filter (SCIM)
     * @request GET:/v1/scim/Users
     * @secure
     * @response `200` `UserListResponse` The list of users
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `500` `ScimError`
     */
    getUsers: (
      query?: {
        /** Number of items per page */
        count?: number;
        /** Start index for pagination */
        startIndex?: number;
        /**
         * Filter for users. Only userName, emails[type eq "work"].value and externalId is supported. Email and externalId are case sensitive.
         * @example "userName eq "john" and externalId eq "john-123" and emails[type eq "work"].value eq "john@example.com""
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<UserListResponse, ScimError>({
        path: `/v1/scim/Users`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name CreateUser
     * @summary Create a new user (SCIM)
     * @request POST:/v1/scim/Users
     * @secure
     * @response `201` `UserResponse` The created user
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `409` `ScimError`
     * @response `500` `ScimError`
     */
    createUser: (data: UserCreateRequest, params: RequestParams = {}) =>
      this.request<UserResponse, ScimError>({
        path: `/v1/scim/Users`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name GetUser
     * @summary Return a user by its ID
     * @request GET:/v1/scim/Users/{id}
     * @secure
     * @response `200` `UserResponse` A user
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `500` `ScimError`
     */
    getUser: (id: string, params: RequestParams = {}) =>
      this.request<UserResponse, ScimError>({
        path: `/v1/scim/Users/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name PatchUser
     * @summary Patch a user by its ID
     * @request PATCH:/v1/scim/Users/{id}
     * @secure
     * @response `200` `UserResponse` The updated user
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `409` `ScimError`
     * @response `500` `ScimError`
     */
    patchUser: (
      id: string,
      data: UserPatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<UserResponse, ScimError>({
        path: `/v1/scim/Users/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Integration:SCIM
     * @name DeleteUser
     * @summary Delete a user by its ID
     * @request DELETE:/v1/scim/Users/{id}
     * @secure
     * @response `204` `void` No content
     * @response `400` `ScimError`
     * @response `403` `ScimError`
     * @response `404` `ScimError`
     * @response `500` `ScimError`
     */
    deleteUser: (id: string, params: RequestParams = {}) =>
      this.request<void, ScimError>({
        path: `/v1/scim/Users/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns seniorities ordered by `level` ascending. Supports `limit` / `offset` pagination.
     *
     * @tags Core Data:Seniority
     * @name GetSeniorities
     * @summary List seniorities
     * @request GET:/v1/seniority
     * @secure
     * @response `200` `SeniorityListResponse` Paginated list of seniorities
     * @response `400` `SeniorityErrorResponse` Bad request — invalid pagination parameters
     * @response `403` `void` Forbidden — caller lacks seniority:full_read
     * @response `500` `void` Server error
     */
    getSeniorities: (
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns 100 results.
         * @min 1
         * @max 1000
         * @default 100
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<SeniorityListResponse, SeniorityErrorResponse | void>({
        path: `/v1/seniority`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new seniority. `level` is required and must be unique across the tenant.
     *
     * @tags Core Data:Seniority
     * @name CreateSeniority
     * @summary Create a seniority
     * @request POST:/v1/seniority
     * @secure
     * @response `201` `Seniority` Seniority created
     * @response `400` `SeniorityErrorResponse` Bad request — invalid input
     * @response `403` `void` Forbidden — caller lacks seniority:full_write
     * @response `409` `SeniorityErrorResponse` Conflict — `level` already taken
     * @response `500` `void` Server error
     */
    createSeniority: (
      data: SeniorityCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<Seniority, SeniorityErrorResponse | void>({
        path: `/v1/seniority`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Seniority
     * @name GetSeniority
     * @summary Get a seniority
     * @request GET:/v1/seniority/{seniority_id}
     * @secure
     * @response `200` `Seniority` Seniority found
     * @response `403` `void` Forbidden — caller lacks seniority:full_read
     * @response `404` `void` Seniority not found
     * @response `500` `void` Server error
     */
    getSeniority: (seniorityId: string, params: RequestParams = {}) =>
      this.request<Seniority, void>({
        path: `/v1/seniority/${seniorityId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates a seniority. Only provided fields are updated. Set `description` to `null` to clear it; omit it to leave it unchanged.
     *
     * @tags Core Data:Seniority
     * @name UpdateSeniority
     * @summary Update a seniority
     * @request PATCH:/v1/seniority/{seniority_id}
     * @secure
     * @response `200` `Seniority` Seniority updated
     * @response `400` `SeniorityErrorResponse` Bad request — invalid input
     * @response `403` `void` Forbidden — caller lacks seniority:full_write
     * @response `404` `void` Seniority not found
     * @response `409` `SeniorityErrorResponse` Conflict — `level` already taken
     * @response `500` `void` Server error
     */
    updateSeniority: (
      seniorityId: string,
      data: SeniorityUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<Seniority, SeniorityErrorResponse | void>({
        path: `/v1/seniority/${seniorityId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a seniority. Fails with `409 Conflict` when any employee, price list item, or reservation still references the seniority — clear or reassign those references first.
     *
     * @tags Core Data:Seniority
     * @name DeleteSeniority
     * @summary Delete a seniority
     * @request DELETE:/v1/seniority/{seniority_id}
     * @secure
     * @response `204` `void` Seniority deleted
     * @response `403` `void` Forbidden — caller lacks seniority:full_write
     * @response `404` `void` Seniority not found
     * @response `409` `SeniorityErrorResponse` Conflict — seniority is referenced and cannot be deleted
     * @response `500` `void` Server error
     */
    deleteSeniority: (seniorityId: string, params: RequestParams = {}) =>
      this.request<void, void | SeniorityErrorResponse>({
        path: `/v1/seniority/${seniorityId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Retrieve a list of skills with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Core Data:Skills
     * @name GetSkills
     * @summary Get all Skills
     * @request GET:/v1/skill
     * @secure
     * @response `200` `(SkillResponse)[]` OK
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getSkills: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<SkillResponse[], Error>({
        path: `/v1/skill`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new skill with optional translations in multiple languages
     *
     * @tags Core Data:Skills
     * @name CreateSkill
     * @summary Create a Skill
     * @request POST:/v1/skill
     * @secure
     * @response `201` `SkillResponse` Created
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createSkill: (data: SkillCreateRequest, params: RequestParams = {}) =>
      this.request<SkillResponse, Error>({
        path: `/v1/skill`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name GetSkillById
     * @summary Get Skill by ID
     * @request GET:/v1/skill/id/{id}
     * @secure
     * @response `200` `SkillResponse` OK
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getSkillById: (id: string, params: RequestParams = {}) =>
      this.request<SkillResponse, Error>({
        path: `/v1/skill/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name UpdateSkillById
     * @summary Update Skill by ID
     * @request PATCH:/v1/skill/id/{id}
     * @secure
     * @response `200` `SkillResponse` OK
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateSkillById: (
      id: string,
      data: SkillCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<SkillResponse, Error | void>({
        path: `/v1/skill/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name DeleteSkillById
     * @summary Delete Skill by ID
     * @request DELETE:/v1/skill/id/{id}
     * @secure
     * @response `200` `void` OK
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteSkillById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/skill/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name GetSkillByExternalId
     * @summary Get Skill by External ID
     * @request GET:/v1/skill/external_id/{external_id}
     * @secure
     * @response `200` `SkillResponse` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getSkillByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<SkillResponse, Error>({
        path: `/v1/skill/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name UpdateSkillByExternalId
     * @summary Update Skill by External ID
     * @request PATCH:/v1/skill/external_id/{external_id}
     * @secure
     * @response `200` `SkillResponse` OK
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateSkillByExternalId: (
      externalId: string,
      data: SkillCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<SkillResponse, Error | void>({
        path: `/v1/skill/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name DeleteSkillByExternalId
     * @summary Delete Skill by External ID
     * @request DELETE:/v1/skill/external_id/{external_id}
     * @secure
     * @response `200` `void` OK
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteSkillByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/skill/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name GetSkillTranslations
     * @summary Get all translations for a skill
     * @request GET:/v1/skill/id/{id}/translations
     * @secure
     * @response `200` `(SkillTranslationResponse)[]` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getSkillTranslations: (id: string, params: RequestParams = {}) =>
      this.request<SkillTranslationResponse[], Error>({
        path: `/v1/skill/id/${id}/translations`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name CreateSkillTranslation
     * @summary Create a translation for a skill
     * @request POST:/v1/skill/id/{id}/translations
     * @secure
     * @response `201` `SkillTranslationResponse` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createSkillTranslation: (
      id: string,
      data: SkillTranslationRequest,
      params: RequestParams = {},
    ) =>
      this.request<SkillTranslationResponse, Error>({
        path: `/v1/skill/id/${id}/translations`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name UpdateSkillTranslation
     * @summary Update a specific skill translation
     * @request PUT:/v1/skill/id/{id}/translations/language/{language}
     * @secure
     * @response `200` `SkillTranslationResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateSkillTranslation: (
      id: string,
      language: string,
      data: SkillTranslationRequest,
      params: RequestParams = {},
    ) =>
      this.request<SkillTranslationResponse, Error>({
        path: `/v1/skill/id/${id}/translations/language/${language}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Skills
     * @name DeleteSkillTranslation
     * @summary Delete a specific skill translation
     * @request DELETE:/v1/skill/id/{id}/translations/language/{language}
     * @secure
     * @response `204` `object`
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteSkillTranslation: (
      id: string,
      language: string,
      params: RequestParams = {},
    ) =>
      this.request<object, Error>({
        path: `/v1/skill/id/${id}/translations/language/${language}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns all task budgets defined for tasks in the specified project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgets
     * @summary List task budgets for a project
     * @request GET:/v1/project/id/{id}/task/budget
     * @secure
     * @response `200` `(TaskBudget)[]` Task budgets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgets: (id: string, params: RequestParams = {}) =>
      this.request<TaskBudget[], Error>({
        path: `/v1/project/id/${id}/task/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgetById
     * @summary Get a task budget by task ID
     * @request GET:/v1/project/id/{id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgetById: (
      id: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/id/${taskId}/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a task budget for the specified task, or updates it if it already exists.
     *
     * @tags Projects:Tasks
     * @name CreateProjectTaskBudgetById
     * @summary Create or update a task budget by task ID
     * @request POST:/v1/project/id/{id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget created or updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createProjectTaskBudgetById: (
      id: string,
      taskId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/id/${taskId}/budget`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the planned hours for an existing task budget.
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskBudgetById
     * @summary Update a task budget by task ID
     * @request PATCH:/v1/project/id/{id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateProjectTaskBudgetById: (
      id: string,
      taskId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/id/${taskId}/budget`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskBudgetById
     * @summary Delete a task budget by task ID
     * @request DELETE:/v1/project/id/{id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget deleted successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectTaskBudgetById: (
      id: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/id/${taskId}/budget`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgetByProjectIdAndTaskExternalId
     * @summary Get a task budget by task external ID
     * @request GET:/v1/project/id/{id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgetByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a task budget for the specified task, or updates it if it already exists.
     *
     * @tags Projects:Tasks
     * @name CreateProjectTaskBudgetByProjectIdAndTaskExternalId
     * @summary Create or update a task budget by task external ID
     * @request POST:/v1/project/id/{id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget created or updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createProjectTaskBudgetByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/budget`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the planned hours for an existing task budget.
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskBudgetByProjectIdAndTaskExternalId
     * @summary Update a task budget by task external ID
     * @request PATCH:/v1/project/id/{id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateProjectTaskBudgetByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/budget`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskBudgetByProjectIdAndTaskExternalId
     * @summary Delete a task budget by task external ID
     * @request DELETE:/v1/project/id/{id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget deleted successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectTaskBudgetByProjectIdAndTaskExternalId: (
      id: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/id/${id}/task/external_id/${taskExternalId}/budget`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns all task budgets defined for tasks in the specified project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgetsByExternalId
     * @summary List task budgets for a project by external ID
     * @request GET:/v1/project/external_id/{external_id}/task/budget
     * @secure
     * @response `200` `(TaskBudget)[]` Task budgets retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgetsByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget[], Error>({
        path: `/v1/project/external_id/${externalId}/task/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgetByExternalId
     * @summary Get a task budget by project external ID and task ID
     * @request GET:/v1/project/external_id/{external_id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgetByExternalId: (
      externalId: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a task budget for the specified task, or updates it if it already exists.
     *
     * @tags Projects:Tasks
     * @name CreateProjectTaskBudgetByExternalId
     * @summary Create or update a task budget by project external ID and task ID
     * @request POST:/v1/project/external_id/{external_id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget created or updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createProjectTaskBudgetByExternalId: (
      externalId: string,
      taskId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/budget`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the planned hours for an existing task budget.
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskBudgetByExternalId
     * @summary Update a task budget by project external ID and task ID
     * @request PATCH:/v1/project/external_id/{external_id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateProjectTaskBudgetByExternalId: (
      externalId: string,
      taskId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/budget`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskBudgetByExternalId
     * @summary Delete a task budget by project external ID and task ID
     * @request DELETE:/v1/project/external_id/{external_id}/task/id/{task_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget deleted successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectTaskBudgetByExternalId: (
      externalId: string,
      taskId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/id/${taskId}/budget`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name GetProjectTaskBudgetByProjectExternalIdAndTaskExternalId
     * @summary Get a task budget by project and task external IDs
     * @request GET:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget retrieved successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectTaskBudgetByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/budget`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a task budget for the specified task, or updates it if it already exists.
     *
     * @tags Projects:Tasks
     * @name CreateProjectTaskBudgetByProjectExternalIdAndTaskExternalId
     * @summary Create or update a task budget by project and task external IDs
     * @request POST:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget created or updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    createProjectTaskBudgetByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/budget`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the planned hours for an existing task budget.
     *
     * @tags Projects:Tasks
     * @name UpdateProjectTaskBudgetByProjectExternalIdAndTaskExternalId
     * @summary Update a task budget by project and task external IDs
     * @request PATCH:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateProjectTaskBudgetByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      data: TaskBudgetUpsertRequest,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/budget`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the task budget for the specified task in the project.
     *
     * @tags Projects:Tasks
     * @name DeleteProjectTaskBudgetByProjectExternalIdAndTaskExternalId
     * @summary Delete a task budget by project and task external IDs
     * @request DELETE:/v1/project/external_id/{external_id}/task/external_id/{task_external_id}/budget
     * @secure
     * @response `200` `TaskBudget` Task budget deleted successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteProjectTaskBudgetByProjectExternalIdAndTaskExternalId: (
      externalId: string,
      taskExternalId: string,
      params: RequestParams = {},
    ) =>
      this.request<TaskBudget, Error>({
        path: `/v1/project/external_id/${externalId}/task/external_id/${taskExternalId}/budget`,
        method: "DELETE",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of teams with optional filtering, sorting, and pagination. **Filtering by timestamps:** - Use `createdAfter`/`createdBefore` to filter by creation date - Use `updatedAfter`/`updatedBefore` to filter by last update date - All timestamps should be in ISO 8601 format (e.g., 2024-01-15T10:30:00Z) **Sorting:** - Use `sortBy` to specify the field to sort by (createdAt, updatedAt, or name) - Use `sortDirection` to specify ascending (asc) or descending (desc) order **Pagination:** - Use `limit` to specify maximum number of results (default: 100, max: 1000) - Use `offset` to skip a number of results for pagination
     *
     * @tags Core Data:Teams
     * @name GetTeams
     * @summary Get all Teams
     * @request GET:/v1/team
     * @secure
     * @response `200` `(Team)[]` Get all Teams
     * @response `500` `Error`
     */
    getTeams: (
      query?: {
        /**
         * Filter records created on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter records created on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter records updated on or after this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter records updated on or before this timestamp (ISO 8601 datetime format, e.g., 2024-01-15T10:30:00Z)
         * @format date-time
         */
        updatedBefore?: string;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort results by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction (ascending or descending)
         * @default "desc"
         */
        sortDirection?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<Team[], Error>({
        path: `/v1/team`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new team (organization unit of type TEAM). **Required:** `name` is the only required field. **Optional fields:** `externalId`, `description`, `startDate`, `endDate`. Dates must be strings in YYYY-MM-DD format. **Relationships:** Use the `relationships` array to link the team to addresses, leads, team members, or team offerings at creation time. Each relationship specifies: - `relationship`: One of `address`, `lead`, `teamMember`, `teamOffering` - `id` or `ids`: UUID(s) of the related entity (use `id` for single, `ids` for multiple) - `idField`: Usually `"id"` — the field to match against - `overwrite`: Replace existing relationships of this type - `ignoreMissing`: If true, skip missing IDs instead of failing **Example:** To create a team with a lead and team members, include `relationships` with `relationship: "lead"` (with `id`) and `relationship: "teamMember"` (with `ids` array).
     *
     * @tags Core Data:Teams
     * @name CreateTeam
     * @summary Create Team
     * @request POST:/v1/team
     * @secure
     * @response `200` `Team` Create Team
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createTeam: (data: TeamCreate, params: RequestParams = {}) =>
      this.request<Team, Error>({
        path: `/v1/team`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Team by ID
     *
     * @tags Core Data:Teams
     * @name GetTeamById
     * @summary Get Team by ID
     * @request GET:/v1/team/id/{id}
     * @secure
     * @response `200` `Team` Get Team by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamById: (id: string, params: RequestParams = {}) =>
      this.request<Team, Error>({
        path: `/v1/team/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Team by ID
     *
     * @tags Core Data:Teams
     * @name UpdateTeamById
     * @summary Update Team by ID
     * @request PATCH:/v1/team/id/{id}
     * @secure
     * @response `200` `Team` Update Team by ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateTeamById: (
      id: string,
      data: TeamCreate,
      params: RequestParams = {},
    ) =>
      this.request<Team, Error | void>({
        path: `/v1/team/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Team by external ID
     *
     * @tags Core Data:Teams
     * @name GetTeamByExternalId
     * @summary Get Team by external ID
     * @request GET:/v1/team/external_id/{external_id}
     * @secure
     * @response `200` `(Team)[]` Get Team by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<Team[], Error>({
        path: `/v1/team/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Team by external ID
     *
     * @tags Core Data:Teams
     * @name UpdateTeamByExternalId
     * @summary Update Team by external ID
     * @request PATCH:/v1/team/external_id/{external_id}
     * @secure
     * @response `200` `Team` Update Team by external ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateTeamByExternalId: (
      externalId: string,
      data: TeamCreate,
      params: RequestParams = {},
    ) =>
      this.request<Team, Error | void>({
        path: `/v1/team/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all time entries ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetAlltimeEntry
     * @summary Get all time entries
     * @request GET:/v1/time_entry
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get all time entries
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAlltimeEntry: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete time entries
     *
     * @tags Time Tracking:Time Entries
     * @name DeleteTimeEntries
     * @summary Delete time entries
     * @request DELETE:/v1/time_entry
     * @secure
     * @response `200` `(TimeEntryDeleteResponse)[]` Deleted time entries
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteTimeEntries: (
      query: {
        ids: string[];
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
        /**
         * When true, the timecard status is not reset to SAVED after deleting time entries.
         * @default false
         */
        preserveStatus?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryDeleteResponse[], Error>({
        path: `/v1/time_entry`,
        method: "DELETE",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all updated time entries ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetAllUpdatedTimeEntries
     * @summary Get all time entries updated after timestamp
     * @request GET:/v1/time_entry/updated
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get all time entries that were updated after given timestamp
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllUpdatedTimeEntries: (
      query: {
        /**
         * Timestamp in YYYY-MM-DDTHH:MM:SSZ format, inclusive
         * @format timestamp
         */
        updatedAfter: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/updated`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete time entry by time entry external id
     *
     * @tags Time Tracking:Time Entries
     * @name DeleteTimeEntryByTimeEntryExternalId
     * @summary Delete time entry by time entry external id
     * @request DELETE:/v1/time_entry/time_entry_external_id/{time_entry_external_id}
     * @secure
     * @response `200` `TimeEntryDeleteResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteTimeEntryByTimeEntryExternalId: (
      timeEntryExternalId: string,
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
        /**
         * When true, the timecard status is not reset to SAVED after deleting time entries.
         * @default false
         */
        preserveStatus?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryDeleteResponse, Error>({
        path: `/v1/time_entry/time_entry_external_id/${timeEntryExternalId}`,
        method: "DELETE",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get employee time entries for a specific employee by external id, ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeExternalId
     * @summary Get employee time entries by employee external id
     * @request GET:/v1/time_entry/employee/external_id/{external_id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get time entries by employee external id
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create employee time entries for a specific employee by external id
     *
     * @tags Time Tracking:Time Entries
     * @name PostTimeEntriesByEmployeeExternalId
     * @summary Post employee time entries by employee external id
     * @request POST:/v1/time_entry/employee/external_id/{external_id}
     * @secure
     * @response `200` `(TimeEntryPatchResponse)[]` Post time entries by employee id
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    postTimeEntriesByEmployeeExternalId: (
      externalId: string,
      data: TimeEntryPostRequest[],
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryPatchResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Update employee time entries for a specific employee by external id
     *
     * @tags Time Tracking:Time Entries
     * @name PatchTimeEntriesByEmployeeExternalId
     * @summary Update employee time entries by employee external id
     * @request PATCH:/v1/time_entry/employee/external_id/{external_id}
     * @secure
     * @response `200` `(TimeEntryPatchResponse)[]` Updated
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchTimeEntriesByEmployeeExternalId: (
      externalId: string,
      data: TimeEntryPatchRequest[],
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryPatchResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get updated employee time entries for a specific employee by external id, ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetUpdatedTimeEntriesByEmployeeExternalId
     * @summary Get updated employee time entries by employee external id
     * @request GET:/v1/time_entry/employee/external_id/{external_id}/updated
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get updated time entries by employee external id
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getUpdatedTimeEntriesByEmployeeExternalId: (
      externalId: string,
      query: {
        /**
         * Timestamp in YYYY-MM-DDTHH:MM:SSZ format, inclusive
         * @format timestamp
         */
        updatedAfter: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}/updated`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get employee time entries for a specific employee by id, ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeId
     * @summary Get employee time entries by employee id
     * @request GET:/v1/time_entry/employee/id/{id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create employee time entries for a specific employee by id
     *
     * @tags Time Tracking:Time Entries
     * @name PostTimeEntriesByEmployeeId
     * @summary Post employee time entries by employee id
     * @request POST:/v1/time_entry/employee/id/{id}
     * @secure
     * @response `200` `(TimeEntryPatchResponse)[]` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    postTimeEntriesByEmployeeId: (
      id: string,
      data: TimeEntryPostRequest[],
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryPatchResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Update employee time entries for a specific employee by id
     *
     * @tags Time Tracking:Time Entries
     * @name PatchTimeEntriesByEmployeeId
     * @summary Update employee time entries by employee id
     * @request PATCH:/v1/time_entry/employee/id/{id}
     * @secure
     * @response `200` `(TimeEntryPatchResponse)[]` Updated
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchTimeEntriesByEmployeeId: (
      id: string,
      data: TimeEntryPatchRequest[],
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryPatchResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}`,
        method: "PATCH",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get updated employee time entries for a specific employee by id, ordered by date (ascending, oldest first)
     *
     * @tags Time Tracking:Time Entries
     * @name GetUpdatedTimeEntriesByEmployeeId
     * @summary Get updated employee time entries by employee id
     * @request GET:/v1/time_entry/employee/id/{id}/updated
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get updated time entries by employee id
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getUpdatedTimeEntriesByEmployeeId: (
      id: string,
      query: {
        /**
         * Timestamp in YYYY-MM-DDTHH:MM:SSZ format, inclusive
         * @format timestamp
         */
        updatedAfter: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}/updated`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time entries by employee ID and time entry ID
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeIdAndTimeEntryId
     * @summary Get time entries by employee ID and time entry ID
     * @request GET:/v1/time_entry/employee/id/{id}/time_entry_id/{time_entry_id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get time entries by employee ID and time entry ID
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeIdAndTimeEntryId: (
      id: string,
      timeEntryId: string,
      query?: {
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}/time_entry_id/${timeEntryId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete time entry by employee ID and time entry ID
     *
     * @tags Time Tracking:Time Entries
     * @name DeleteTimeEntryByEmployeeIdAndTimeEntryId
     * @summary Delete time entry by employee ID and time entry ID
     * @request DELETE:/v1/time_entry/employee/id/{id}/time_entry_id/{time_entry_id}
     * @secure
     * @response `200` `TimeEntryDeleteResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteTimeEntryByEmployeeIdAndTimeEntryId: (
      id: string,
      timeEntryId: string,
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
        /**
         * When true, the timecard status is not reset to SAVED after deleting time entries.
         * @default false
         */
        preserveStatus?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryDeleteResponse, Error>({
        path: `/v1/time_entry/employee/id/${id}/time_entry_id/${timeEntryId}`,
        method: "DELETE",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time entries by employee ID and time entry external ID
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeIdAndTimeEntryExternalId
     * @summary Get time entries by employee ID and time entry external ID
     * @request GET:/v1/time_entry/employee/id/{id}/time_entry_external_id/{time_entry_external_id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get time entries by employee ID and time entry ID
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeIdAndTimeEntryExternalId: (
      id: string,
      timeEntryExternalId: string,
      query?: {
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/id/${id}/time_entry_external_id/${timeEntryExternalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time entry by employee external ID and time entry external ID
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeExternalIdAndTimeEntryExternalId
     * @summary Get time entry by employee external ID and time entry external ID
     * @request GET:/v1/time_entry/employee/external_id/{external_id}/time_entry_external_id/{time_entry_external_id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get time entry by employee external ID and time entry external ID
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeExternalIdAndTimeEntryExternalId: (
      externalId: string,
      timeEntryExternalId: string,
      query?: {
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}/time_entry_external_id/${timeEntryExternalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete time entry by employee external ID and time entry external ID
     *
     * @tags Time Tracking:Time Entries
     * @name DeleteTimeEntryByExternalIdAndEmployeeExternalId
     * @summary Delete time entry by employee external ID and time entry external ID
     * @request DELETE:/v1/time_entry/employee/external_id/{external_id}/time_entry_external_id/{time_entry_external_id}
     * @secure
     * @response `200` `TimeEntryDeleteResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteTimeEntryByExternalIdAndEmployeeExternalId: (
      externalId: string,
      timeEntryExternalId: string,
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
        /**
         * When true, the timecard status is not reset to SAVED after deleting time entries.
         * @default false
         */
        preserveStatus?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryDeleteResponse, Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}/time_entry_external_id/${timeEntryExternalId}`,
        method: "DELETE",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time entry by employee external ID and time entry ID
     *
     * @tags Time Tracking:Time Entries
     * @name GetTimeEntriesByEmployeeExternalIdAndTimeEntryId
     * @summary Get time entry by employee external ID and time entry ID
     * @request GET:/v1/time_entry/employee/external_id/{external_id}/time_entry_id/{time_entry_id}
     * @secure
     * @response `200` `(TimeEntryResponse)[]` Get time entry by employee external ID and time entry external ID
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeEntriesByEmployeeExternalIdAndTimeEntryId: (
      externalId: string,
      timeEntryId: string,
      query?: {
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeEntryResponse[], Error>({
        path: `/v1/time_entry/employee/external_id/${externalId}/time_entry_id/${timeEntryId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Set timecard status by employee id and time card id. This will update the timecard status and the time entries statuses to the given status.
 *
 * @tags Time Tracking:Time Entries
 * @name SetTimecardStatusByEmployeeIdAndTimeCardId
 * @summary Set timecard status by employee id and time card id
 * @request POST:/v1/time_entry/employee/id/{id}/time_card/id/{time_card_id}
 * @secure
 * @response `200` `{
    timeCard?: FullTimecardsResponse,
  /** Time entries that were updated *\/
    timeEntries?: (TimeEntryPatchResponse)[],

}` Timecard status set
 * @response `400` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    setTimecardStatusByEmployeeIdAndTimeCardId: (
      id: string,
      timeCardId: string,
      data: {
        /** Timecard status */
        status?: "SUBMITTED" | "SAVED";
      },
      query?: {
        /**
         * When true, bypasses the hours freeze check. Requires hr_admin or above role.
         * @default false
         */
        overrideFreeze?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          timeCard?: FullTimecardsResponse;
          /** Time entries that were updated */
          timeEntries?: TimeEntryPatchResponse[];
        },
        Error
      >({
        path: `/v1/time_entry/employee/id/${id}/time_card/id/${timeCardId}`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get all time reports
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetAllTimeReports
     * @summary Get all time reports
     * @request GET:/v1/time_reporting
     * @secure
     * @response `200` `(TimeReporting)[]` Get all time reports
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllTimeReports: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific business unit by external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByBusinessUnitExternalId
     * @summary Get time reports by business unit external id
     * @request GET:/v1/time_reporting/business_unit/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by business unit external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByBusinessUnitExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/business_unit/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific business unit by id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByBusinessUnitId
     * @summary Get time reports by business unit id
     * @request GET:/v1/time_reporting/business_unit/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by business unit id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByBusinessUnitId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/business_unit/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific company by external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByCompanyExternalId
     * @summary Get time reports by company external id
     * @request GET:/v1/time_reporting/company/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by company external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByCompanyExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/company/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific company by id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByCompanyId
     * @summary Get time reports by company id
     * @request GET:/v1/time_reporting/company/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by company id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByCompanyId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/company/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific customer by their external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByCustomerExternalId
     * @summary Get time reports by customer external id
     * @request GET:/v1/time_reporting/customer/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get customer by external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByCustomerExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/customer/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific customer by their id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByCustomerId
     * @summary Get time reports by customer id
     * @request GET:/v1/time_reporting/customer/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get customer by id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByCustomerId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/customer/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific employee by external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByEmployeeExternalId
     * @summary Get time reports by employee external id
     * @request GET:/v1/time_reporting/employee/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by employee external id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByEmployeeExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/employee/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific employee by email
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByEmployeeEmail
     * @summary Get time reports by employee email
     * @request GET:/v1/time_reporting/employee/email/{email}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by employee email
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByEmployeeEmail: (
      email: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/employee/email/${email}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reports for a specific employee by id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByEmployeeId
     * @summary Get time reports by employee id
     * @request GET:/v1/time_reporting/employee/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reports by employee id
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByEmployeeId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/employee/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reporting for specific project by external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByProjectExternalId
     * @summary Get time reporting by project external id
     * @request GET:/v1/time_reporting/project/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reporting by project external id
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByProjectExternalId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/project/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reporting for specific project by id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByProjectId
     * @summary Get time reporting by project id
     * @request GET:/v1/time_reporting/project/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reporting by project id
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByProjectId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/project/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reporting for specific team by external id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByExternalTeamId
     * @summary Get time reporting by team external id
     * @request GET:/v1/time_reporting/team/external_id/{external_id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reporting by team external id
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByExternalTeamId: (
      externalId: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/team/external_id/${externalId}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Get time reporting for team by id
     *
     * @tags Reporting:Legacy Time Reporting
     * @name GetTimeReportingByTeamId
     * @summary Get time reporting by team id
     * @request GET:/v1/time_reporting/team/id/{id}
     * @secure
     * @response `200` `(TimeReporting)[]` Get time reporting by team id
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getTimeReportingByTeamId: (
      id: string,
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReporting[], Error>({
        path: `/v1/time_reporting/team/id/${id}`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Retrieve employee timesheets for a given month or date range, with optional filtering by employee, project, or customer. Each timesheet represents one employee's time reporting for a specific week within the requested month(s). The response includes the total reported minutes, timesheet status, freeze information, and week-level freeze schedules. **Date handling:** - The `month` path parameter is truncated to the first day of the month (e.g. `2025-01-15` becomes `2025-01-01`). - If `endMonth` is provided, timesheets for all months in the range are returned (inclusive). **Pagination:** - Use `limit` and `offset` query parameters to paginate results. - Default page size is 25, maximum is 100. **Filtering:** - Use the `filter` field to filter by employee ID. - Use the `mode` and `uuids` fields together to filter by employee, project, or customer UUID. - These filters can be combined. **Permissions:** - Results are filtered based on the authenticated user's role and project access. Users only see timesheets they have permission to view.
 *
 * @tags Time Tracking:Timesheets
 * @name GetTimecardsByEmployeeMonth
 * @summary Get timesheets by employee for a month
 * @request POST:/v1/timesheets/by-employee/month/{month}
 * @secure
 * @response `200` `{
  /** The organization's freeze interval setting. Determines whether timesheets are frozen on a weekly or monthly basis. *\/
    freezeInterval: FreezeInterval,
  /**
   * Freeze schedule for each week in the requested date range. Each entry contains the week's start date and when that week will be frozen.
   * - For monthly freeze: all weeks in the same month share the same `freezesAt` date.
   * - For weekly freeze: each week has its own `freezesAt` date.
   * - `freezesAt` is `null` when no freeze settings are configured.
   *\/
    weekFreezeInfo: (WeekFreezeInfo)[],
  /** Array of employee timesheets. Each timesheet represents one employee's time reporting for a specific week. An employee may appear multiple times if the date range spans multiple weeks. *\/
    timecards: (FullTimecardsResponse)[],

}` Timesheets matching the search criteria with freeze information.
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getTimecardsByEmployeeMonth: (
      month: string,
      data: {
        /**
         * Free text search query to match against employee names. Pass an empty string `""` to skip text search and return all employees (subject to filters).
         * @maxLength 100
         * @example ""
         */
        text: string;
        /**
         * Boolean filter expression for filtering results. Currently supports filtering by employee ID using the `in` operator.
         *
         * **Structure:** An object where keys are field names and values are comparison expressions. A comparison expression is an object where keys are operators and values are the comparison values.
         *
         * **Supported fields:**
         * - `id` — Employee UUID
         *
         * **Supported operators:**
         * - `in` — Matches any of the provided values (array of UUIDs)
         *
         * **Logical operators** (for combining multiple conditions):
         * - `_and` — All conditions must match (array of filter expressions)
         * - `_or` — At least one condition must match (array of filter expressions)
         *
         * Pass an empty object `{}` to skip filtering and return all results.
         * @example {"id":{"in":["a1b2c3d4-e5f6-7890-abcd-ef1234567890","b2c3d4e5-f6a7-8901-bcde-f12345678901"]}}
         */
        filter: BackendBoolExp;
        /**
         * Determines how the `uuids` array is interpreted for filtering:
         * - `all` — No UUID-based filtering; the `uuids` field is ignored.
         * - `employee` — Filter timesheets to only include the specified employee UUIDs.
         * - `project` — Filter timesheets to only include employees who have reported time on the specified project UUIDs.
         * - `customer` — Filter timesheets to only include employees who have reported time on projects belonging to the specified customer UUIDs.
         * @default "all"
         * @example "all"
         */
        mode?: "all" | "employee" | "project" | "customer";
        /**
         * Array of UUIDs to filter by. How these UUIDs are interpreted depends on the `mode` field. Ignored when `mode` is `all`.
         * @example []
         */
        uuids?: string[];
      },
      query?: {
        /**
         * Maximum number of employee timesheets to return per page. Must be between 1 and 100.
         * @min 1
         * @max 100
         * @default 25
         * @example 25
         */
        limit?: number;
        /**
         * Number of results to skip for pagination. Use together with `limit` to page through results.
         * @min 0
         * @default 0
         * @example 0
         */
        offset?: number;
        /**
         * End month in YYYY-MM-DD format (inclusive). Any day of the month is accepted; it will be truncated to the first day of the month. If omitted, only the `month` specified in the path is returned. Must be greater than or equal to `month`.
         * @format date
         * @example "2025-03-01"
         */
        endMonth?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          /** The organization's freeze interval setting. Determines whether timesheets are frozen on a weekly or monthly basis. */
          freezeInterval: FreezeInterval;
          /**
           * Freeze schedule for each week in the requested date range. Each entry contains the week's start date and when that week will be frozen.
           * - For monthly freeze: all weeks in the same month share the same `freezesAt` date.
           * - For weekly freeze: each week has its own `freezesAt` date.
           * - `freezesAt` is `null` when no freeze settings are configured.
           */
          weekFreezeInfo: WeekFreezeInfo[];
          /** Array of employee timesheets. Each timesheet represents one employee's time reporting for a specific week. An employee may appear multiple times if the date range spans multiple weeks. */
          timecards: FullTimecardsResponse[];
        },
        Error
      >({
        path: `/v1/timesheets/by-employee/month/${month}`,
        method: "POST",
        query: query,
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Retrieve a list of won/lost reasons with optional filtering and pagination.
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name GetWonLostReasons
     * @summary Get all Won/Lost Reasons
     * @request GET:/v1/opportunity/won-lost-reason
     * @secure
     * @response `200` `(WonLostReasonResponse)[]` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getWonLostReasons: (
      query?: {
        /**
         * Include archived won/lost reasons. Default is false.
         * @default false
         */
        archived?: boolean;
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse[], Error>({
        path: `/v1/opportunity/won-lost-reason`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new won/lost reason. If an externalId is provided and already exists, the existing record is updated (upsert).
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name CreateWonLostReason
     * @summary Create a Won/Lost Reason
     * @request POST:/v1/opportunity/won-lost-reason
     * @secure
     * @response `200` `WonLostReasonResponse` OK (upsert of existing record)
     * @response `201` `WonLostReasonResponse` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    createWonLostReason: (
      data: WonLostReasonCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name GetWonLostReasonById
     * @summary Get Won/Lost Reason by ID
     * @request GET:/v1/opportunity/won-lost-reason/id/{id}
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getWonLostReasonById: (id: string, params: RequestParams = {}) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name UpdateWonLostReasonById
     * @summary Update Won/Lost Reason by ID
     * @request PATCH:/v1/opportunity/won-lost-reason/id/{id}
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateWonLostReasonById: (
      id: string,
      data: WonLostReasonUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Soft-deletes a won/lost reason by its ID.
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name DeleteWonLostReasonById
     * @summary Delete Won/Lost Reason by ID
     * @request DELETE:/v1/opportunity/won-lost-reason/id/{id}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteWonLostReasonById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v1/opportunity/won-lost-reason/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Restores a soft-deleted won/lost reason by its ID.
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name RestoreWonLostReasonById
     * @summary Restore Won/Lost Reason by ID
     * @request POST:/v1/opportunity/won-lost-reason/id/{id}/restore
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    restoreWonLostReasonById: (id: string, params: RequestParams = {}) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/id/${id}/restore`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name GetWonLostReasonByExternalId
     * @summary Get Won/Lost Reason by External ID
     * @request GET:/v1/opportunity/won-lost-reason/externalId/{externalId}
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getWonLostReasonByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/externalId/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name UpdateWonLostReasonByExternalId
     * @summary Update Won/Lost Reason by External ID
     * @request PATCH:/v1/opportunity/won-lost-reason/externalId/{externalId}
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateWonLostReasonByExternalId: (
      externalId: string,
      data: WonLostReasonUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/externalId/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Soft-deletes a won/lost reason by its external ID.
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name DeleteWonLostReasonByExternalId
     * @summary Delete Won/Lost Reason by External ID
     * @request DELETE:/v1/opportunity/won-lost-reason/externalId/{externalId}
     * @secure
     * @response `204` `void` No Content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteWonLostReasonByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/opportunity/won-lost-reason/externalId/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Restores a soft-deleted won/lost reason by its external ID.
     *
     * @tags Opportunities:Won/Lost Reasons
     * @name RestoreWonLostReasonByExternalId
     * @summary Restore Won/Lost Reason by External ID
     * @request POST:/v1/opportunity/won-lost-reason/externalId/{externalId}/restore
     * @secure
     * @response `200` `WonLostReasonResponse` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    restoreWonLostReasonByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<WonLostReasonResponse, Error>({
        path: `/v1/opportunity/won-lost-reason/externalId/${externalId}/restore`,
        method: "POST",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns all holidays that are currently enabled for the given country within the specified date range. The result merges standard public holidays (those enabled via holiday settings) and custom company holidays (work pattern holidays). Only holidays on or after 2026-01-01 are supported. The `endDate` is exclusive. To include holidays on a specific last day, set `endDate` to the day after. Used internally to determine non-working days for flex balance and allocation working-day calculations.
     *
     * @tags Core Data:Work Packages
     * @name GetHolidays
     * @summary Get enabled holidays for a country within date range
     * @request GET:/v1/workpackages/{countryCode}/holidays
     * @secure
     * @response `200` `(PublicHoliday)[]` List of enabled holidays
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getHolidays: (
      countryCode: string,
      query: {
        /**
         * Start date of the range (inclusive)
         * @format date
         */
        startDate: string;
        /**
         * End date of the range (exclusive)
         * @format date
         */
        endDate: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<PublicHoliday[], Error>({
        path: `/v1/workpackages/${countryCode}/holidays`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full catalogue of public holidays recognised for the given country, each with its current enabled/disabled status. Use this endpoint to populate the holiday settings UI — it shows which holidays exist and whether they are currently counted as non-working days. The optional `year` parameter controls which calendar year is used to generate the `sampleDate` field on each holiday entry (useful for displaying example dates to users). Defaults to the current year.
     *
     * @tags Core Data:Work Packages
     * @name GetAvailableHolidays
     * @summary Get all available holidays for a country
     * @request GET:/v1/workpackages/{countryCode}/holidays/available
     * @secure
     * @response `200` `(AvailableHoliday)[]` List of all available holidays with their settings
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAvailableHolidays: (
      countryCode: string,
      query?: {
        /** Year to get sample dates for (defaults to current year) */
        year?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<AvailableHoliday[], Error>({
        path: `/v1/workpackages/${countryCode}/holidays/available`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the persisted enable/disable settings for each public holiday in the given country. A setting record is only present for holidays that have been explicitly configured; holidays without a setting record fall back to their default enabled state. Prefer `GET .../holidays/available` when you need to display the holiday catalogue in a UI — it combines the setting state with descriptive metadata in one call.
     *
     * @tags Core Data:Work Packages
     * @name GetCountryHolidaySettings
     * @summary Get holiday settings for a country
     * @request GET:/v1/workpackages/{countryCode}/holidays/settings
     * @secure
     * @response `200` `CountryHolidaySettingsResponse` List of holiday settings
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getCountryHolidaySettings: (
      countryCode: string,
      params: RequestParams = {},
    ) =>
      this.request<CountryHolidaySettingsResponse, Error>({
        path: `/v1/workpackages/${countryCode}/holidays/settings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Enables or disables multiple public holidays in a single request for the given country. Each item in the request body references a holiday by its `holidayReference` string (e.g. `"Christmas Day"`) and sets it to `enabled: true` or `false`. Settings are upserted — existing records are updated and missing ones are created. Holidays not included in the request are left unchanged. Changes take effect immediately and affect all working-day calculations (flex balances, allocations) from 2026-01-01 onwards.
     *
     * @tags Core Data:Work Packages
     * @name BatchUpsertCountryHolidaySettings
     * @summary Batch update holiday settings
     * @request PUT:/v1/workpackages/{countryCode}/holidays/settings
     * @secure
     * @response `200` `CountryHolidaySettingsResponse` Holiday settings updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    batchUpsertCountryHolidaySettings: (
      countryCode: string,
      data: BatchUpdateHolidaySettingsRequest,
      params: RequestParams = {},
    ) =>
      this.request<CountryHolidaySettingsResponse, Error>({
        path: `/v1/workpackages/${countryCode}/holidays/settings`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Enables or disables a single public holiday for the given country. Use this endpoint when toggling one holiday at a time; use `PUT .../holidays/settings` for bulk changes. The `holidayReference` path parameter is the English identifier of the holiday as returned in the `reference` field of the available-holidays response (e.g. `Christmas%20Day`).
     *
     * @tags Core Data:Work Packages
     * @name UpsertCountryHolidaySetting
     * @summary Update a holiday setting
     * @request PUT:/v1/workpackages/{countryCode}/holidays/settings/{holidayReference}
     * @secure
     * @response `200` `CountryHolidaySetting` Holiday setting updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    upsertCountryHolidaySetting: (
      countryCode: string,
      holidayReference: string,
      data: UpdateHolidaySettingRequest,
      params: RequestParams = {},
    ) =>
      this.request<CountryHolidaySetting, Error>({
        path: `/v1/workpackages/${countryCode}/holidays/settings/${holidayReference}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns all custom company holidays (work pattern holidays) defined for the given country. These are organisation-specific non-working days added on top of the standard public holiday calendar — for example a company anniversary or a local office closure. Use the optional `year` query parameter to filter results to a specific calendar year.
     *
     * @tags Core Data:Work Packages
     * @name GetWorkPatternHolidays
     * @summary List work pattern holidays for a country
     * @request GET:/v1/workpackages/{countryCode}/work-pattern-holidays
     * @secure
     * @response `200` `WorkPatternHolidaysResponse` List of work pattern holidays
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getWorkPatternHolidays: (
      countryCode: string,
      query?: {
        /** Filter by year */
        year?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<WorkPatternHolidaysResponse, Error>({
        path: `/v1/workpackages/${countryCode}/work-pattern-holidays`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Adds a custom company holiday for the given country. The date must be 2026-01-01 or later. Returns 409 if a work pattern holiday already exists on the same date for that country. Once created, the date is treated as a non-working day in all flex balance and allocation calculations for the country.
     *
     * @tags Core Data:Work Packages
     * @name CreateWorkPatternHoliday
     * @summary Create a work pattern holiday
     * @request POST:/v1/workpackages/{countryCode}/work-pattern-holidays
     * @secure
     * @response `201` `WorkPatternHoliday` Work pattern holiday created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `409` `Error` A work pattern holiday already exists for this date
     * @response `500` `Error`
     */
    createWorkPatternHoliday: (
      countryCode: string,
      data: CreateWorkPatternHolidayRequest,
      params: RequestParams = {},
    ) =>
      this.request<WorkPatternHoliday, Error>({
        path: `/v1/workpackages/${countryCode}/work-pattern-holidays`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the details of a single custom company holiday identified by its UUID.
     *
     * @tags Core Data:Work Packages
     * @name GetWorkPatternHolidayById
     * @summary Get a work pattern holiday by ID
     * @request GET:/v1/workpackages/{countryCode}/work-pattern-holidays/{workPatternHolidayId}
     * @secure
     * @response `200` `WorkPatternHoliday` Work pattern holiday details
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getWorkPatternHolidayById: (
      countryCode: string,
      workPatternHolidayId: string,
      params: RequestParams = {},
    ) =>
      this.request<WorkPatternHoliday, Error>({
        path: `/v1/workpackages/${countryCode}/work-pattern-holidays/${workPatternHolidayId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates the date and/or name of an existing custom company holiday. The new date must be 2026-01-01 or later. Returns 409 if another work pattern holiday already exists on the target date for that country.
     *
     * @tags Core Data:Work Packages
     * @name UpdateWorkPatternHoliday
     * @summary Update a work pattern holiday
     * @request PUT:/v1/workpackages/{countryCode}/work-pattern-holidays/{workPatternHolidayId}
     * @secure
     * @response `200` `WorkPatternHoliday` Work pattern holiday updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error` A work pattern holiday already exists for this date
     * @response `500` `Error`
     */
    updateWorkPatternHoliday: (
      countryCode: string,
      workPatternHolidayId: string,
      data: UpdateWorkPatternHolidayRequest,
      params: RequestParams = {},
    ) =>
      this.request<WorkPatternHoliday, Error>({
        path: `/v1/workpackages/${countryCode}/work-pattern-holidays/${workPatternHolidayId}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Permanently removes a custom company holiday. Once deleted, the date is no longer treated as a non-working day for the country. This action cannot be undone.
     *
     * @tags Core Data:Work Packages
     * @name DeleteWorkPatternHoliday
     * @summary Delete a work pattern holiday
     * @request DELETE:/v1/workpackages/{countryCode}/work-pattern-holidays/{workPatternHolidayId}
     * @secure
     * @response `204` `void` Work pattern holiday deleted successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteWorkPatternHoliday: (
      countryCode: string,
      workPatternHolidayId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v1/workpackages/${countryCode}/work-pattern-holidays/${workPatternHolidayId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
  v2 = {
    /**
     * @description Applies an allocation to the specified time period. The allocation can either replace existing allocations in that time period (replaceExisting: true) or be inserted between them, splitting the existing allocations into separate parts (replaceExisting: false). ## Allocation Modes The opening/reservation has an `allocationMode` that determines how allocations are interpreted: ### Percentage Mode (`allocationMode: "allocation"`) Use `allocationValue` to set a percentage (0-100): ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-04-09", "endDate": "2025-04-10", "allocationValue": 50, "replaceExisting": true } ``` This sets 50% allocation for the specified period. ### Hours Mode (`allocationMode: "hours"`) Use `hoursValue` to set actual hours for the period: ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-04-09", "endDate": "2025-04-10", "hoursValue": 8.0, "replaceExisting": true } ``` This allocates 8 hours for the specified period. The hours are for the entire period, not per day. If the period spans multiple working days, the hours are distributed across those days. ## Examples ### Example 1: Set 100% allocation for a period (percentage mode) ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-01-01", "endDate": "2025-06-01", "allocationValue": 100, "replaceExisting": true } ``` ### Example 2: Set 8 hours allocation (hours mode) ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-04-09", "endDate": "2025-04-10", "hoursValue": 8.0, "replaceExisting": true } ``` ### Example 3: Insert a partial allocation without replacing existing ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-03-01", "endDate": "2025-04-01", "allocationValue": 50, "replaceExisting": false } ``` This inserts a 50% allocation, splitting any existing allocations at the boundaries. ### Example 4: Clear allocation for a period ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-04-09", "endDate": "2025-04-10", "allocationValue": 0, "replaceExisting": true } ``` Or for hours mode: ```json { "reservationId": "eb096ced-d6a3-4332-a22f-3db6a603880a", "startDate": "2025-04-09", "endDate": "2025-04-10", "hoursValue": 0, "replaceExisting": true } ```
     *
     * @tags Projects:Allocations
     * @name ApplyAllocationV2
     * @summary Apply an allocation to a time period
     * @request PUT:/v2/allocation
     * @secure
     * @response `200` `AllocationResponseV2` Allocation applied successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    applyAllocationV2: (
      data: AllocationRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<AllocationResponseV2, Error>({
        path: `/v2/allocation`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Core Data:Business Units
 * @name GetBusinessUnits
 * @summary List business units
 * @request GET:/v2/business_units
 * @secure
 * @response `200` `{
    data: (BusinessUnitResponse)[],
    pagination: PaginationInfo,

}` List of business units
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getBusinessUnits: (
      query?: {
        /** @default 100 */
        limit?: number;
        /** @default 0 */
        offset?: number;
        /** @default "createdAt" */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /** @default "desc" */
        orderBy?: "asc" | "desc";
        /**
         * JSON filter string. Supported fields: id, externalId, name, description, leadId, parentId, createdAt, updatedAt, startDate, endDate, searchText.
         *
         * Example to find by externalId: `{"externalId":{"equals":"BU-001"}}`
         * Example to search by name: `{"searchText":"Marketing"}`
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data: BusinessUnitResponse[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v2/business_units`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name CreateBusinessUnit
     * @summary Create a new business unit
     * @request POST:/v2/business_units
     * @secure
     * @response `201` `BusinessUnitResponse` Business unit created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    createBusinessUnit: (
      data: BusinessUnitCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnitResponse, Error>({
        path: `/v2/business_units`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitById
     * @summary Get business unit by ID
     * @request GET:/v2/business_units/{id}
     * @secure
     * @response `200` `BusinessUnitResponse` Business unit details
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitById: (id: string, params: RequestParams = {}) =>
      this.request<BusinessUnitResponse, Error>({
        path: `/v2/business_units/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name UpdateBusinessUnitById
     * @summary Update business unit
     * @request PATCH:/v2/business_units/{id}
     * @secure
     * @response `200` `BusinessUnitResponse` Business unit updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateBusinessUnitById: (
      id: string,
      data: BusinessUnitUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<BusinessUnitResponse, Error>({
        path: `/v2/business_units/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name DeleteBusinessUnitById
     * @summary Delete business unit
     * @request DELETE:/v2/business_units/{id}
     * @secure
     * @response `204` `void` Business unit deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteBusinessUnitById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/business_units/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitManagers
     * @summary List business unit managers
     * @request GET:/v2/business_units/{id}/managers
     * @secure
     * @response `200` `ManagerListResponse` List of business unit managers
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitManagers: (id: string, params: RequestParams = {}) =>
      this.request<ManagerListResponse, Error>({
        path: `/v2/business_units/${id}/managers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name AddBusinessUnitManager
     * @summary Add business unit manager
     * @request POST:/v2/business_units/{id}/managers
     * @secure
     * @response `201` `ManagerResponse` Manager added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    addBusinessUnitManager: (
      id: string,
      data: ManagerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerResponse, Error>({
        path: `/v2/business_units/${id}/managers`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name UpdateBusinessUnitManager
     * @summary Update business unit manager
     * @request PATCH:/v2/business_units/{id}/managers/{managerId}
     * @secure
     * @response `200` `ManagerResponse` Manager updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateBusinessUnitManager: (
      id: string,
      managerId: string,
      data: ManagerUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerResponse, Error>({
        path: `/v2/business_units/${id}/managers/${managerId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name RemoveBusinessUnitManager
     * @summary Remove business unit manager
     * @request DELETE:/v2/business_units/{id}/managers/{managerId}
     * @secure
     * @response `204` `void` Manager removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeBusinessUnitManager: (
      id: string,
      managerId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/business_units/${id}/managers/${managerId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitMembers
     * @summary List business unit members
     * @request GET:/v2/business_units/{id}/members
     * @secure
     * @response `200` `MemberListResponse` List of business unit members
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitMembers: (id: string, params: RequestParams = {}) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/business_units/${id}/members`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name AddBusinessUnitMembers
     * @summary Add business unit members
     * @request POST:/v2/business_units/{id}/members
     * @secure
     * @response `201` `MemberListResponse` Members added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addBusinessUnitMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/business_units/${id}/members`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name SyncBusinessUnitMembers
     * @summary Replace all business unit members
     * @request PUT:/v2/business_units/{id}/members
     * @secure
     * @response `200` `MemberListResponse` Members synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncBusinessUnitMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/business_units/${id}/members`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name RemoveBusinessUnitMember
     * @summary Remove business unit member
     * @request DELETE:/v2/business_units/{id}/members/{memberId}
     * @secure
     * @response `204` `void` Member removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeBusinessUnitMember: (
      id: string,
      memberId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/business_units/${id}/members/${memberId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name GetBusinessUnitOfferings
     * @summary List business unit offerings
     * @request GET:/v2/business_units/{id}/offerings
     * @secure
     * @response `200` `OfferingListResponse` List of business unit offerings
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getBusinessUnitOfferings: (id: string, params: RequestParams = {}) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/business_units/${id}/offerings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name AddBusinessUnitOfferings
     * @summary Add business unit offerings
     * @request POST:/v2/business_units/{id}/offerings
     * @secure
     * @response `201` `OfferingListResponse` Offerings added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addBusinessUnitOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/business_units/${id}/offerings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name SyncBusinessUnitOfferings
     * @summary Replace all business unit offerings
     * @request PUT:/v2/business_units/{id}/offerings
     * @secure
     * @response `200` `OfferingListResponse` Offerings synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncBusinessUnitOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/business_units/${id}/offerings`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Business Units
     * @name RemoveBusinessUnitOffering
     * @summary Remove business unit offering
     * @request DELETE:/v2/business_units/{id}/offerings/{offeringId}
     * @secure
     * @response `204` `void` Offering removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeBusinessUnitOffering: (
      id: string,
      offeringId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/business_units/${id}/offerings/${offeringId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
 * @description Returns a paginated list of all commercial roles in the system. Supports filtering by creation and update timestamps, and includes standard pagination parameters. **Permissions**: All authenticated users can list roles.
 *
 * @tags Core Data:Roles
 * @name GetCommercialRolesV2
 * @summary List all commercial roles
 * @request GET:/v2/commercial_role
 * @secure
 * @response `200` `{
    commercialRoles?: (CommercialRole)[],
  /** Total number of commercial roles matching filters *\/
    count?: number,
    limit?: number,
    offset?: number,

}` Successfully retrieved list of commercial roles
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getCommercialRolesV2: (
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Filter roles created on or after this date (inclusive, ISO 8601 format in UTC)
         * @format date-time
         */
        createdAfter?: string;
        /**
         * Filter roles created before this date (exclusive, ISO 8601 format in UTC)
         * @format date-time
         */
        createdBefore?: string;
        /**
         * Filter roles updated on or after this date (inclusive, ISO 8601 format in UTC)
         * @format date-time
         */
        updatedAfter?: string;
        /**
         * Filter roles updated before this date (exclusive, ISO 8601 format in UTC)
         * @format date-time
         */
        updatedBefore?: string;
        /** The field to sort the commercial roles by. Default is createdAt */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /** The order to sort the commercial roles by. Default is desc */
        orderBy?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          commercialRoles?: CommercialRole[];
          /** Total number of commercial roles matching filters */
          count?: number;
          limit?: number;
          offset?: number;
        },
        Error
      >({
        path: `/v2/commercial_role`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new commercial role in the system. **Permissions**: Requires administrator or HR admin permissions. **Validation rules**: - `name` is required and must not be empty - `name` should be unique (recommended but not enforced) - `description` is optional - `selfAllocation` defaults to false if not provided
     *
     * @tags Core Data:Roles
     * @name CreateCommercialRoleV2
     * @summary Create a new commercial role
     * @request POST:/v2/commercial_role
     * @secure
     * @response `201` `CommercialRole` Commercial role created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createCommercialRoleV2: (
      data: CommercialRoleCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CommercialRole, Error>({
        path: `/v2/commercial_role`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns a single commercial role by its unique identifier. **Permissions**: All authenticated users can view roles.
     *
     * @tags Core Data:Roles
     * @name GetCommercialRoleByIdV2
     * @summary Get a commercial role by ID
     * @request GET:/v2/commercial_role/id/{id}
     * @secure
     * @response `200` `CommercialRole` Successfully retrieved commercial role
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCommercialRoleByIdV2: (id: string, params: RequestParams = {}) =>
      this.request<CommercialRole, Error>({
        path: `/v2/commercial_role/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Replaces an existing commercial role. **All fields in the request body replace the stored values; any nullable field omitted from the body is cleared.** This is full PUT semantics — use it when you want to write the entire object at once (e.g. building it on the frontend). For partial updates that leave omitted fields untouched, use the PATCH endpoint at the same URL. **Permissions**: Requires administrator or HR admin permissions. **Validation rules**: - Role must exist - `name` is required and must not be empty - `name` should be unique (recommended but not enforced) - All fields are replaced (not merged)
     *
     * @tags Core Data:Roles
     * @name UpdateCommercialRoleByIdV2
     * @summary Replace a commercial role (full update)
     * @request PUT:/v2/commercial_role/id/{id}
     * @secure
     * @response `200` `CommercialRole` Commercial role updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateCommercialRoleByIdV2: (
      id: string,
      data: CommercialRoleUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CommercialRole, Error>({
        path: `/v2/commercial_role/id/${id}`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates only the fields included in the request body. Fields omitted from the body are left unchanged. Nullable fields (`description`) can be explicitly cleared by sending `null`. **Permissions**: Requires administrator or HR admin permissions. **Field semantics**: - `name` (optional): if provided, must be non-empty. - `description` (optional, nullable): omit to keep current value, send a string to set, send `null` to clear. - `selfAllocation` (optional): omit to keep current value.
     *
     * @tags Core Data:Roles
     * @name PatchCommercialRoleByIdV2
     * @summary Partially update a commercial role
     * @request PATCH:/v2/commercial_role/id/{id}
     * @secure
     * @response `200` `CommercialRole` Commercial role updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    patchCommercialRoleByIdV2: (
      id: string,
      data: CommercialRolePatchRequest,
      params: RequestParams = {},
    ) =>
      this.request<CommercialRole, Error>({
        path: `/v2/commercial_role/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a commercial role from the system. **Permissions**: Requires administrator permissions. **Important**: - If the role is referenced by any reservations (openings), allocations, or other entities, the deletion will fail with a 409 Conflict error. - Consider updating entities that reference this role before deletion.
     *
     * @tags Core Data:Roles
     * @name DeleteCommercialRoleByIdV2
     * @summary Delete a commercial role
     * @request DELETE:/v2/commercial_role/id/{id}
     * @secure
     * @response `204` `void` Commercial role deleted successfully (no content in response)
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteCommercialRoleByIdV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/commercial_role/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Get all Companies
     *
     * @tags Core Data:Companies
     * @name GetCompaniesV2
     * @summary Get all Companies
     * @request GET:/v2/company
     * @secure
     * @response `200` `(CompanyV2)[]` Get all Companies
     * @response `400` `Error`
     * @response `500` `Error`
     */
    getCompaniesV2: (
      query?: {
        /**
         * Maximum number of results to return
         * @default 100
         */
        limit?: number;
        /**
         * Number of results to skip
         * @default 0
         */
        offset?: number;
        /**
         * Field to sort by
         * @default "createdAt"
         */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /**
         * Sort direction
         * @default "desc"
         */
        orderBy?: "asc" | "desc";
        /**
         * JSON filter string. Supported fields: id, externalId, name, description, companyType, parentId, createdAt, updatedAt, startDate, endDate, searchText.
         * Example: {"searchText":"Acme"}
         * Example: {"companyType":{"equals":"PARTNER"}}
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanyV2[], Error>({
        path: `/v2/company`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Create a new company (organization unit of type COMPANY). **Required:** `name` and `companyType` (e.g. `INTERNAL` or `EXTERNAL`). **Optional fields:** `externalId`, `description`, `startDate`, `endDate`, `addressId`. Dates must be strings in YYYY-MM-DD format. **Managers and employees:** Use `manager.ids` to assign manager(s) and `companyEmployee.ids` to assign company employees. Both accept arrays of employee UUIDs. **Parent company:** Use `parentCompany` to set a parent (for subsidiaries). Provide either `id` (UUID) or `externalId`, not both. **Note:** This v2 API uses a flatter structure than the v1 API. Use `manager.ids` instead of `relationships` with `relationship: "lead"`.
     *
     * @tags Core Data:Companies
     * @name CreateCompanyV2
     * @summary Create Company
     * @request POST:/v2/company
     * @secure
     * @response `201` `CompanyV2` Create Company
     * @response `400` `Error`
     * @response `500` `Error`
     */
    createCompanyV2: (
      data: CompanyCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CompanyV2, Error>({
        path: `/v2/company`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Company by ID
     *
     * @tags Core Data:Companies
     * @name GetCompanyByIdV2
     * @summary Get Company by ID
     * @request GET:/v2/company/id/{id}
     * @secure
     * @response `200` `CompanyV2` Get Company by ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyByIdV2: (id: string, params: RequestParams = {}) =>
      this.request<CompanyV2, Error>({
        path: `/v2/company/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Company by ID
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyByIdV2
     * @summary Update Company by ID
     * @request PATCH:/v2/company/id/{id}
     * @secure
     * @response `200` `CompanyV2` Update Company by ID
     * @response `400` `Error`
     * @response `404` `void` Returns empty object if invalid ID is provided and nothing is updated
     * @response `500` `Error`
     */
    updateCompanyByIdV2: (
      id: string,
      data: CompanyUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CompanyV2, Error | void>({
        path: `/v2/company/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Get Company by external ID
     *
     * @tags Core Data:Companies
     * @name GetCompanyByExternalIdV2
     * @summary Get Company by external ID
     * @request GET:/v2/company/external_id/{external_id}
     * @secure
     * @response `200` `(CompanyV2)[]` Get Company by external ID
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyByExternalIdV2: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<CompanyV2[], Error>({
        path: `/v2/company/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Update Company by external ID
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyByExternalIdV2
     * @summary Update Company by external ID
     * @request PATCH:/v2/company/external_id/{external_id}
     * @secure
     * @response `200` `CompanyV2` Update Company by external ID
     * @response `400` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateCompanyByExternalIdV2: (
      externalId: string,
      data: CompanyUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CompanyV2, Error>({
        path: `/v2/company/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns CV metadata only (no `data`). Sorted by createdAt descending.
     *
     * @tags Users:Profile
     * @name ListEmployeeCvsV2
     * @summary List the CVs for an employee
     * @request GET:/v2/employee/id/{id}/cvs
     * @secure
     * @response `200` `(CvSummary)[]` CVs listed successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    listEmployeeCvsV2: (id: string, params: RequestParams = {}) =>
      this.request<CvSummary[], Error>({
        path: `/v2/employee/id/${id}/cvs`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new CV under the given employee. * `name` is required. * `data` is required and is sanitized strictly — oversized strings/arrays, malformed dates, out-of-range ratings, or duplicate IDs cause a `400 Bad Request`. Unknown fields are silently dropped at the OpenAPI binding layer. * `status` defaults to `DRAFT`. Setting `status` to `PRIMARY` will automatically demote any existing PRIMARY CV for the same `(employeeId, language)` in the same transaction. * `language` defaults to `"en"`, `active` defaults to `false`. The returned `Cv` includes the persisted `data` object as a round-trip of the validated payload.
     *
     * @tags Users:Profile
     * @name CreateEmployeeCvV2
     * @summary Create a new CV for an employee
     * @request POST:/v2/employee/id/{id}/cvs
     * @secure
     * @response `201` `Cv` CV created successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createEmployeeCvV2: (
      id: string,
      data: CreateCvRequest,
      params: RequestParams = {},
    ) =>
      this.request<Cv, Error>({
        path: `/v2/employee/id/${id}/cvs`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the full CV including its `data` JSON.
     *
     * @tags Users:Profile
     * @name GetEmployeeCvV2
     * @summary Get a single CV
     * @request GET:/v2/employee/id/{id}/cvs/{cv_id}
     * @secure
     * @response `200` `Cv` CV retrieved successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeCvV2: (id: string, cvId: string, params: RequestParams = {}) =>
      this.request<Cv, Error>({
        path: `/v2/employee/id/${id}/cvs/${cvId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Partial update of metadata and/or `data`. * Omit a field to leave it unchanged. * Send an explicit `null` for a nullable field (`description`, `templateId`) to clear the column — for example to unassign a previously chosen CV template. ## Side effects * **PRIMARY invariant** — if the *resulting* row will be PRIMARY (either because `status` is being set to `PRIMARY`, or the row is already PRIMARY and `language` is changing), any other PRIMARY CV in the new `(employeeId, language)` space is demoted to PUBLISHED in the same transaction. * **PDF cache invalidation** — any change to `data`, `templateId`, or `language` clears both `fileId` and `fileGeneratedAt`. The next `GET .../pdf` will re-render the CV and refresh the cache in the background. `data`, when present, is validated against the same strict schema as `POST` — see `CvData` for the constraints.
     *
     * @tags Users:Profile
     * @name UpdateEmployeeCvV2
     * @summary Update a CV
     * @request PATCH:/v2/employee/id/{id}/cvs/{cv_id}
     * @secure
     * @response `200` `Cv` CV updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateEmployeeCvV2: (
      id: string,
      cvId: string,
      data: UpdateCvRequest,
      params: RequestParams = {},
    ) =>
      this.request<Cv, Error>({
        path: `/v2/employee/id/${id}/cvs/${cvId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Hard delete of the CV record and its cached PDF file (if any).
     *
     * @tags Users:Profile
     * @name DeleteEmployeeCvV2
     * @summary Delete a CV
     * @request DELETE:/v2/employee/id/{id}/cvs/{cv_id}
     * @secure
     * @response `204` `void` CV deleted successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeCvV2: (
      id: string,
      cvId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/employee/id/${id}/cvs/${cvId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Streams the CV as a PDF. * If a cached file exists and is current (i.e. nothing affecting the render has changed since it was generated), it is served straight from object storage. * Otherwise the backend re-renders the CV using its `templateId`, `language`, and `data`, returns the PDF, and asynchronously writes the result back to the cache. Cache invalidation triggers on any change to `data`, `templateId`, or `language` (see PATCH for details). A CV without a `templateId` cannot be rendered — `GET .../pdf` will return `500` in that case.
     *
     * @tags Users:Profile
     * @name DownloadEmployeeCvPdfV2
     * @summary Download the PDF of a CV
     * @request GET:/v2/employee/id/{id}/cvs/{cv_id}/pdf
     * @secure
     * @response `200` `File` PDF returned successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    downloadEmployeeCvPdfV2: (
      id: string,
      cvId: string,
      params: RequestParams = {},
    ) =>
      this.request<Blob, Error>({
        path: `/v2/employee/id/${id}/cvs/${cvId}/pdf`,
        method: "GET",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the employee record together with the employee's current business country (resolved against the organization default when no explicit assignment exists).
     *
     * @tags Users:Profile
     * @name GetEmployeeV2
     * @summary Get an employee by id
     * @request GET:/v2/employee/id/{id}
     * @secure
     * @response `200` `EmployeeResponseV2` Successful operation
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeV2: (id: string, params: RequestParams = {}) =>
      this.request<EmployeeResponseV2, Error>({
        path: `/v2/employee/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes an employee by id. Note that this endpoint is intended for testing and staging environments.
     *
     * @tags Users:Profile
     * @name DeleteEmployeeV2
     * @summary Delete an employee by id. Note that this endpoint is intended for testing and staging environments.
     * @request DELETE:/v2/employee/id/{id}
     * @secure
     * @response `204` `void` No content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/employee/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Delete the cost for an employee.
     *
     * @tags Users:Profile
     * @name DeleteEmployeeCostV2
     * @summary Delete the cost for an employee
     * @request DELETE:/v2/employee/id/{id}/cost
     * @secure
     * @response `204` `void` No content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeCostV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/employee/id/${id}/cost`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the employee record together with the employee's current business country (resolved against the organization default when no explicit assignment exists).
     *
     * @tags Users:Profile
     * @name GetEmployeeByExternalIdv2
     * @summary Get an employee by external id
     * @request GET:/v2/employee/external_id/{external_id}
     * @secure
     * @response `200` `EmployeeResponseV2` Successful operation
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeByExternalIdv2: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeResponseV2, Error>({
        path: `/v2/employee/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete an employee by external id. Note that this endpoint is intended for testing and staging environments.
     *
     * @tags Users:Profile
     * @name DeleteEmployeeByExternalIdv2
     * @summary Delete an employee by external id. Note that this endpoint is intended for testing and staging environments.
     * @request DELETE:/v2/employee/external_id/{external_id}
     * @secure
     * @response `204` `void` No content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeByExternalIdv2: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/employee/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the employee record together with the employee's current business country (resolved against the organization default when no explicit assignment exists).
     *
     * @tags Users:Profile
     * @name GetEmployeeByEmailV2
     * @summary Get an employee by email
     * @request GET:/v2/employee/email/{email}
     * @secure
     * @response `200` `EmployeeResponseV2` Successful operation
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeByEmailV2: (email: string, params: RequestParams = {}) =>
      this.request<EmployeeResponseV2, Error>({
        path: `/v2/employee/email/${email}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Delete an employee by email. Note that this endpoint is intended for testing and staging environments.
     *
     * @tags Users:Profile
     * @name DeleteEmployeeByEmailV2
     * @summary Delete an employee by email. Note that this endpoint is intended for testing and staging environments.
     * @request DELETE:/v2/employee/email/{email}
     * @secure
     * @response `204` `void` No content
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeByEmailV2: (email: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/employee/email/${email}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Gets the current business country for an employee. Every employee always has a business country (either explicitly assigned or the organization default).
     *
     * @tags Users:Profile
     * @name GetEmployeeBusinessCountryV2
     * @summary Get the current business country for an employee
     * @request GET:/v2/employee/id/{id}/business_country
     * @secure
     * @response `200` `EmployeeBusinessCountryResponse` Employee business country retrieved successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getEmployeeBusinessCountryV2: (id: string, params: RequestParams = {}) =>
      this.request<EmployeeBusinessCountryResponse, Error>({
        path: `/v2/employee/id/${id}/business_country`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates a new business country assignment for an employee. Returns 409 if an assignment with the same start date already exists.
     *
     * @tags Users:Profile
     * @name CreateEmployeeBusinessCountryV2
     * @summary Create a new business country assignment for an employee
     * @request POST:/v2/employee/id/{id}/business_country
     * @secure
     * @response `201` `EmployeeBusinessCountryResponse` Business country assignment created successfully
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createEmployeeBusinessCountryV2: (
      id: string,
      data: CreateEmployeeBusinessCountryRequest,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeBusinessCountryResponse, Error>({
        path: `/v2/employee/id/${id}/business_country`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Gets the full business country assignment history for an employee, ordered by start date.
     *
     * @tags Users:Profile
     * @name GetEmployeeBusinessCountryHistoryV2
     * @summary Get the business country history for an employee
     * @request GET:/v2/employee/id/{id}/business_country/history
     * @secure
     * @response `200` `(EmployeeBusinessCountryHistoryEntry)[]` Employee business country history retrieved successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getEmployeeBusinessCountryHistoryV2: (
      id: string,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeBusinessCountryHistoryEntry[], Error>({
        path: `/v2/employee/id/${id}/business_country/history`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates an existing business country assignment. Can update countryId and/or startDate. Returns 409 if the update would create a duplicate start date.
     *
     * @tags Users:Profile
     * @name UpdateEmployeeBusinessCountryV2
     * @summary Update a business country assignment
     * @request PATCH:/v2/employee/id/{id}/business_country/{business_country_id}
     * @secure
     * @response `200` `EmployeeBusinessCountryResponse` Business country assignment updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateEmployeeBusinessCountryV2: (
      id: string,
      businessCountryId: string,
      data: UpdateEmployeeBusinessCountryRequest,
      params: RequestParams = {},
    ) =>
      this.request<EmployeeBusinessCountryResponse, Error>({
        path: `/v2/employee/id/${id}/business_country/${businessCountryId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes a business country assignment. Admin only.
     *
     * @tags Users:Profile
     * @name DeleteEmployeeBusinessCountryV2
     * @summary Delete a business country assignment
     * @request DELETE:/v2/employee/id/{id}/business_country/{business_country_id}
     * @secure
     * @response `204` `void` Business country assignment deleted successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeBusinessCountryV2: (
      id: string,
      businessCountryId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/employee/id/${id}/business_country/${businessCountryId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Updates the marketing consent for an employee. Only the employee themselves can update their own consent (GDPR compliance).
     *
     * @tags Users:Profile
     * @name PatchEmployeeMarketingConsentV2
     * @summary Update marketing consent for an employee
     * @request PATCH:/v2/employee/id/{id}/marketing-consent
     * @secure
     * @response `200` `MarketingConsentResponse` Marketing consent updated successfully
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    patchEmployeeMarketingConsentV2: (
      id: string,
      data: MarketingConsentRequest,
      params: RequestParams = {},
    ) =>
      this.request<MarketingConsentResponse, Error>({
        path: `/v2/employee/id/${id}/marketing-consent`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Users:Profile
 * @name GetEmployeeStaffingHistoryV2
 * @summary Get the staffing history for an employee
 * @request GET:/v2/employee/id/{id}/staffing_history
 * @secure
 * @response `200` `{
    data: (StaffingHistoryRowV2)[],
    pagination: PaginationInfo,

}` Successful operation
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getEmployeeStaffingHistoryV2: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. Defaults to 200.
         * @min 1
         * @max 10000000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /**
         * Filter candidacies created on or after this date (YYYY-MM-DD). Date boundaries are evaluated in the tenant timezone.
         * @format date
         */
        candidacy_date_from?: string;
        /**
         * Filter candidacies created on or before this date (YYYY-MM-DD). Date boundaries are evaluated in the tenant timezone.
         * @format date
         */
        candidacy_date_to?: string;
        /**
         * Field to sort by. Default `startDate`. The fields `candidateStage`,
         * `buyRate`, `sellRate`, `currencyCode`, and `candidateNote` are only
         * available to callers viewing another employee's history (not self-view);
         * requesting one of them on self-view returns 400.
         * @default "startDate"
         */
        sortBy?:
          | "projectName"
          | "projectType"
          | "customerName"
          | "roleName"
          | "seniorityName"
          | "startDate"
          | "endDate"
          | "status"
          | "candidacyCreatedAt"
          | "wonLostReason"
          | "candidateStage"
          | "buyRate"
          | "sellRate"
          | "currencyCode"
          | "candidateNote";
        /**
         * Sort direction. Default `desc`.
         * @default "desc"
         */
        orderBy?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data: StaffingHistoryRowV2[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v2/employee/id/${id}/staffing_history`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name GetEmployeeProfileHealthV2
     * @summary Get the AI-computed profile health for an employee
     * @request GET:/v2/employee/id/{id}/profile-health
     * @secure
     * @response `200` `EmployeeProfileHealthResponse` Successful operation. Returns the latest profile health row, or null if no row exists yet.
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeProfileHealthV2: (id: string, params: RequestParams = {}) =>
      this.request<EmployeeProfileHealthResponse, Error>({
        path: `/v2/employee/id/${id}/profile-health`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * @description Returns all experiences (work, project history, education, training) recorded for the employee. The result can be filtered by experience type and CV visibility, and is paginated.
 *
 * @tags Users:Profile
 * @name ListEmployeeExperiencesV2
 * @summary List the experiences for an employee
 * @request GET:/v2/employee/id/{id}/experiences
 * @secure
 * @response `200` `{
    data: (ExperienceRowV2)[],
    pagination: PaginationInfo,

}` Successful operation
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    listEmployeeExperiencesV2: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. Defaults to 50.
         * @min 1
         * @max 100
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /** Filter by experience type. Omit to return all types. */
        experience_type?: ExperienceTypeV2;
        /** When true, only experiences flagged as visible in the CV are returned. */
        visible_in_cv?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data: ExperienceRowV2[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v2/employee/id/${id}/experiences`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name CreateEmployeeExperienceV2
     * @summary Create an experience for an employee
     * @request POST:/v2/employee/id/{id}/experiences
     * @secure
     * @response `201` `ExperienceRowV2` Experience created
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createEmployeeExperienceV2: (
      id: string,
      data: ExperienceCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceRowV2, Error>({
        path: `/v2/employee/id/${id}/experiences`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name GetEmployeeExperienceV2
     * @summary Get a single experience
     * @request GET:/v2/employee/id/{id}/experiences/{experience_id}
     * @secure
     * @response `200` `ExperienceRowV2` Successful operation
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getEmployeeExperienceV2: (
      id: string,
      experienceId: string,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceRowV2, Error>({
        path: `/v2/employee/id/${id}/experiences/${experienceId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name UpdateEmployeeExperienceV2
     * @summary Update an experience
     * @request PATCH:/v2/employee/id/{id}/experiences/{experience_id}
     * @secure
     * @response `200` `ExperienceRowV2` Experience updated
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateEmployeeExperienceV2: (
      id: string,
      experienceId: string,
      data: ExperienceUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ExperienceRowV2, Error>({
        path: `/v2/employee/id/${id}/experiences/${experienceId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Users:Profile
     * @name DeleteEmployeeExperienceV2
     * @summary Delete an experience
     * @request DELETE:/v2/employee/id/{id}/experiences/{experience_id}
     * @secure
     * @response `204` `void` No content
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteEmployeeExperienceV2: (
      id: string,
      experienceId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/employee/id/${id}/experiences/${experienceId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name CreateOpeningV2
     * @summary Create a new opening
     * @request POST:/v2/opening
     * @secure
     * @response `201` `OpeningResponseV2` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createOpeningV2: (
      data: OpeningCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<OpeningResponseV2, Error>({
        path: `/v2/opening`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Projects:OpeningsV2
 * @name GetOpeningsV2
 * @summary Get all openings
 * @request GET:/v2/opening
 * @secure
 * @response `200` `{
    openings?: (OpeningResponseV2)[],
  /** The total number of openings *\/
    count?: number,
  /** The offset number used for pagination, i.e 50 would mean to skip the first 50 entries *\/
    offset?: number,
  /** The number of openings per page. Max is 100. *\/
    limit?: number,

}` OK
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `404` `Error`
 * @response `500` `Error`
 */
    getOpeningsV2: (
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /** The field to sort the openings by. Default is createdAt */
        sortBy?: "createdAt" | "updatedAt" | "startDate" | "endDate";
        /** The order to sort the openings by. Default is asc */
        orderBy?: "asc" | "desc";
        /**
         * Advanced filter expression for filtering openings.
         * Should be provided as a JSON string.
         *
         * Supported filter fields:
         * - role, seniority, skill, company, customer, businessUnit, label, staffingLabel, region, staffingManager, projectlike
         * - team, primaryTeam, parentTeam
         * - candidate, interested, matchingSkillsEmployee, matchingRolesEmployee
         * - candidateCount, contracteeCount, speculateeCount
         * - status, workType, startDate, endDate, deadline, probability, searchText
         * - externalId
         * - mergeTargetReservationId
         * - openingStatus (multi-select bucket: "OPEN", "LOST", "CONTRACTED")
         *   implicitly enables includeLost so LOST selections match.
         *
         * Supported operators:
         * - in: filter by multiple IDs, e.g. {"role":{"in":["uuid1","uuid2"]}}
         * - equals, not_equals: exact match, e.g. {"status":{"equals":"open"}}
         * - contains, not_contains: substring match, e.g. {"role":{"name":{"contains":"dev"}}}
         * - starts_with, ends_with: prefix/suffix match, e.g. {"role":{"name":{"starts_with":"Senior"}}}
         * - is_empty, is_not_empty: null checks
         * - greater_than, less_than, greater_than_equal, less_than_equal: for dates/numbers
         * - between: date range filter, e.g. {"deadline":{"between":["2026-01-14","2026-01-21"]}}
         *
         * Logical operators:
         * - and: combine conditions, e.g. {"and":[{"role":{"in":[...]}},{"seniority":{"in":[...]}}]}
         * - or: alternative conditions
         * @example "{"role":{"in":["uuid1","uuid2"]},"searchText":{"contains":"developer"}}"
         */
        filter?: string;
        /** When true, includes lost openings in the results. Default is false (lost openings excluded). */
        includeLost?: boolean;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          openings?: OpeningResponseV2[];
          /** The total number of openings */
          count?: number;
          /** The offset number used for pagination, i.e 50 would mean to skip the first 50 entries */
          offset?: number;
          /** The number of openings per page. Max is 100. */
          limit?: number;
        },
        Error
      >({
        path: `/v2/opening`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningByIdV2
     * @summary Get an opening by ID
     * @request GET:/v2/opening/id/{id}
     * @secure
     * @response `200` `OpeningResponseV2` OK
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningByIdV2: (id: string, params: RequestParams = {}) =>
      this.request<OpeningResponseV2, Error>({
        path: `/v2/opening/id/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name UpdateOpeningByIdV2
     * @summary Update an opening by ID
     * @request PATCH:/v2/opening/id/{id}
     * @secure
     * @response `200` `OpeningResponseV2` OK
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateOpeningByIdV2: (
      id: string,
      data: OpeningUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<OpeningResponseV2, Error>({
        path: `/v2/opening/id/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningByIdV2
     * @summary Delete an opening by ID
     * @request DELETE:/v2/opening/id/{id}
     * @secure
     * @response `204` `void` No content
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningByIdV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Adds the current user as interested in the opening. Only the user themselves can add their own interest.
     *
     * @tags Projects:OpeningsV2
     * @name AddInterestToOpeningV2
     * @summary Add interest to an opening
     * @request POST:/v2/opening/id/{id}/interest
     * @secure
     * @response `204` `void` No content
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addInterestToOpeningV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/interest`,
        method: "POST",
        secure: true,
        ...params,
      }),

    /**
     * @description Removes the current user's interest from the opening. Only the user themselves can remove their own interest.
     *
     * @tags Projects:OpeningsV2
     * @name RemoveInterestFromOpeningV2
     * @summary Remove interest from an opening
     * @request DELETE:/v2/opening/id/{id}/interest
     * @secure
     * @response `204` `void` No content
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeInterestFromOpeningV2: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/interest`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns every employee currently shortlisted as a candidate on the opening. A candidate represents an employee under consideration for the opening before they are promoted to contractee. Each row carries the candidate's `status`, `buyRate`, and `sellRate` alongside basic employee identity fields. Results are filtered to the candidates the caller is permitted to see.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningCandidatesV2
     * @summary List candidates for an opening
     * @request GET:/v2/opening/id/{id}/candidate
     * @secure
     * @response `200` `(CandidateResponseV2)[]` Candidates currently on the opening.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningCandidatesV2: (id: string, params: RequestParams = {}) =>
      this.request<CandidateResponseV2[], Error>({
        path: `/v2/opening/id/${id}/candidate`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Adds an employee as a candidate on the opening. The optional `status`, `buyRate`, and `sellRate` fields seed the initial candidate state; if omitted they default to unset and can be filled in later via PATCH. Returns `400` if the employee is already a candidate on this opening, if `employeeId` is missing, or if the employee cannot be candidated on this opening (e.g. validation in the underlying staffing rules).
     *
     * @tags Projects:OpeningsV2
     * @name AddOpeningCandidateV2
     * @summary Add a candidate to an opening
     * @request POST:/v2/opening/id/{id}/candidate
     * @secure
     * @response `201` `CandidateResponseV2` The newly added candidate.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addOpeningCandidateV2: (
      id: string,
      data: CandidateCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CandidateResponseV2, Error>({
        path: `/v2/opening/id/${id}/candidate`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the candidate row for a single `(opening, employee)` pair. Responds `404` when the employee is not a candidate on this opening.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningCandidateByIdV2
     * @summary Get a candidate by employee ID
     * @request GET:/v2/opening/id/{id}/candidate/{employeeId}
     * @secure
     * @response `200` `CandidateResponseV2` The candidate row for the given opening/employee pair.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningCandidateByIdV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<CandidateResponseV2, Error>({
        path: `/v2/opening/id/${id}/candidate/${employeeId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description PATCH semantics: omit a property to leave it unchanged. Pass `null` for `status`, `buyRate`, or `sellRate` to clear the stored value. The `(opening, employee)` pair must already exist as a candidate; this endpoint does not create candidates — use POST for that.
     *
     * @tags Projects:OpeningsV2
     * @name UpdateOpeningCandidateV2
     * @summary Update a candidate on an opening
     * @request PATCH:/v2/opening/id/{id}/candidate/{employeeId}
     * @secure
     * @response `200` `CandidateResponseV2` The updated candidate row.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateOpeningCandidateV2: (
      id: string,
      employeeId: string,
      data: CandidateUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CandidateResponseV2, Error>({
        path: `/v2/opening/id/${id}/candidate/${employeeId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the candidate row for an `(opening, employee)` pair. Responds `404` when the employee is not a candidate on this opening, so callers cannot rely on idempotent delete — check existence first if a soft-delete experience is required. Any candidate note attached to the pair is left in place; delete the note explicitly via `DELETE /v2/opening/id/{id}/candidate-note/{employeeId}` if needed.
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningCandidateV2
     * @summary Remove a candidate from an opening
     * @request DELETE:/v2/opening/id/{id}/candidate/{employeeId}
     * @secure
     * @response `204` `void` The candidate was removed.
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningCandidateV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/candidate/${employeeId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the candidate notes the caller is allowed to see on this opening. A note is visible when the caller has `opening:full_read` on the opening (with a matching scope target), or when the caller is the employee the note is about. Rows the caller cannot see are silently filtered out. Returns 404 when the opening doesn't exist or is hidden from the caller.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningCandidateNotesV2
     * @summary List candidate notes for an opening
     * @request GET:/v2/opening/id/{id}/candidate-note
     * @secure
     * @response `200` `(CandidateNoteResponseV2)[]` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningCandidateNotesV2: (id: string, params: RequestParams = {}) =>
      this.request<CandidateNoteResponseV2[], Error>({
        path: `/v2/opening/id/${id}/candidate-note`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Creates or replaces a candidate note for an `(opening, employee)` pair. Returns 201 when no prior note existed and 200 when an existing note was replaced. Use `DELETE /v2/opening/id/{id}/candidate-note/{employeeId}` to clear an existing note. Requires the same permissions as managing buy/sell rates on a candidate.
     *
     * @tags Projects:OpeningsV2
     * @name AddOpeningCandidateNoteV2
     * @summary Upsert a candidate note on an opening
     * @request POST:/v2/opening/id/{id}/candidate-note
     * @secure
     * @response `200` `CandidateNoteResponseV2` Replaced
     * @response `201` `CandidateNoteResponseV2` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addOpeningCandidateNoteV2: (
      id: string,
      data: CandidateNoteCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<CandidateNoteResponseV2, Error>({
        path: `/v2/opening/id/${id}/candidate-note`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the candidate note for a single `(opening, employee)` pair. Returns 404 when the note doesn't exist, the opening is hidden, or the caller lacks visibility on the row. Visibility matches the list endpoint: `opening:full_read` on the opening, or the caller reading their own note.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningCandidateNoteByEmployeeV2
     * @summary Get a candidate note by employee ID
     * @request GET:/v2/opening/id/{id}/candidate-note/{employeeId}
     * @secure
     * @response `200` `CandidateNoteResponseV2` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningCandidateNoteByEmployeeV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<CandidateNoteResponseV2, Error>({
        path: `/v2/opening/id/${id}/candidate-note/${employeeId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Deletes the candidate note for an `(opening, employee)` pair. Idempotent — returns 204 whether or not a note row existed. Note that deleting a note does not remove the candidate; conversely, removing the candidate from the opening leaves the note in place (call this endpoint explicitly if the note should be cleared too).
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningCandidateNoteV2
     * @summary Delete a candidate note from an opening
     * @request DELETE:/v2/opening/id/{id}/candidate-note/{employeeId}
     * @secure
     * @response `204` `void` Deleted (idempotent)
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningCandidateNoteV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/candidate-note/${employeeId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns the contractee assigned to the opening, or an empty body when no contractee is set. The `visibleInCv` flag controls whether the contracted person is shown on CV exports for this opening.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningContracteeV2
     * @summary List contractees for an opening
     * @request GET:/v2/opening/id/{id}/contractee
     * @secure
     * @response `200` `ContracteeResponseV2` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningContracteeV2: (id: string, params: RequestParams = {}) =>
      this.request<ContracteeResponseV2, Error>({
        path: `/v2/opening/id/${id}/contractee`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Promotes an existing candidate on the opening to contractee. The employee referenced by `employeeId` must already be a candidate on this opening. If `visibleInCv` is omitted it defaults to `true`. Requires the `CanManageContractees` permission.
     *
     * @tags Projects:OpeningsV2
     * @name AddOpeningContracteeV2
     * @summary Add a contractee to an opening
     * @request POST:/v2/opening/id/{id}/contractee
     * @secure
     * @response `201` `ContracteeResponseV2` Created
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addOpeningContracteeV2: (
      id: string,
      data: ContracteeCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ContracteeResponseV2, Error>({
        path: `/v2/opening/id/${id}/contractee`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Updates editable fields on the contractee row. Only fields present in the body are modified (PATCH semantics). Currently the only editable field is `visibleInCv`. Requires the `CanManageContractees` permission.
     *
     * @tags Projects:OpeningsV2
     * @name UpdateOpeningContracteeV2
     * @summary Update a contractee on an opening
     * @request PATCH:/v2/opening/id/{id}/contractee/{employeeId}
     * @secure
     * @response `200` `ContracteeResponseV2` Updated
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateOpeningContracteeV2: (
      id: string,
      employeeId: string,
      data: ContracteeUpdateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ContracteeResponseV2, Error>({
        path: `/v2/opening/id/${id}/contractee/${employeeId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * @description Removes the contractee row for the given employee on the opening. The candidate record is preserved so staffing history is retained. Requires the `CanManageContractees` permission. Idempotent: a 404 is returned only if the opening itself is not found.
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningContracteeV2
     * @summary Remove a contractee from an opening
     * @request DELETE:/v2/opening/id/{id}/contractee/{employeeId}
     * @secure
     * @response `204` `void` No content
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningContracteeV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/contractee/${employeeId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningShortlistedV2
     * @summary List shortlisted employees for an opening (staffing only)
     * @request GET:/v2/opening/id/{id}/shortlisted
     * @secure
     * @response `200` `(ReservationShortlistedEntryV2)[]` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningShortlistedV2: (id: string, params: RequestParams = {}) =>
      this.request<ReservationShortlistedEntryV2[], Error>({
        path: `/v2/opening/id/${id}/shortlisted`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name AddOpeningShortlistedV2
     * @summary Shortlist an employee for an opening (staffing only)
     * @request POST:/v2/opening/id/{id}/shortlisted
     * @secure
     * @response `201` `ReservationShortlistedEntryV2` Created (or already existed; the existing row is returned)
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addOpeningShortlistedV2: (
      id: string,
      data: ReservationShortlistedCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ReservationShortlistedEntryV2, Error>({
        path: `/v2/opening/id/${id}/shortlisted`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningShortlistedV2
     * @summary Remove an employee from the shortlist (staffing only)
     * @request DELETE:/v2/opening/id/{id}/shortlisted/{employeeId}
     * @secure
     * @response `204` `void` No content
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningShortlistedV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/shortlisted/${employeeId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningUnsuitableV2
     * @summary List employees marked unsuitable for an opening (staffing only)
     * @request GET:/v2/opening/id/{id}/unsuitable
     * @secure
     * @response `200` `(ReservationUnsuitableEntryV2)[]` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningUnsuitableV2: (id: string, params: RequestParams = {}) =>
      this.request<ReservationUnsuitableEntryV2[], Error>({
        path: `/v2/opening/id/${id}/unsuitable`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name AddOpeningUnsuitableV2
     * @summary Mark an employee unsuitable for an opening (staffing only)
     * @request POST:/v2/opening/id/{id}/unsuitable
     * @secure
     * @response `201` `ReservationUnsuitableEntryV2` Created (or already existed; the existing row is returned)
     * @response `400` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addOpeningUnsuitableV2: (
      id: string,
      data: ReservationUnsuitableCreateRequestV2,
      params: RequestParams = {},
    ) =>
      this.request<ReservationUnsuitableEntryV2, Error>({
        path: `/v2/opening/id/${id}/unsuitable`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Projects:OpeningsV2
     * @name DeleteOpeningUnsuitableV2
     * @summary Unmark an employee unsuitable (staffing only)
     * @request DELETE:/v2/opening/id/{id}/unsuitable/{employeeId}
     * @secure
     * @response `204` `void` No content
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteOpeningUnsuitableV2: (
      id: string,
      employeeId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/opening/id/${id}/unsuitable/${employeeId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Aggregated read endpoint that powers the candidate kanban board. Returns every employee related to the opening (contractee, candidate, shortlisted, unsuitable, interested) deduplicated into a single list, with all relation timestamps, candidate fields (status / rates / note), and the employee's own staffing preference attached per row. Bucketing into kanban lanes is intentionally not done server-side — the response carries data, not view structure. Permissions: - Requires opening:full_write on the opening (same gate as /shortlisted and /unsuitable). Callers without this scope receive 403 — there is no soft view of the board. - The endpoint refuses ABSENCE openings with 404, since absences do not have a staffing board.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningStaffingBoardV2
     * @summary Get the staffing board for an opening
     * @request GET:/v2/opening/id/{id}/staffing
     * @secure
     * @response `200` `StaffingBoardResponseV2` OK
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getOpeningStaffingBoardV2: (id: string, params: RequestParams = {}) =>
      this.request<StaffingBoardResponseV2, Error>({
        path: `/v2/opening/id/${id}/staffing`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the list of configured opening kanban statuses for the tenant, ordered by position.
     *
     * @tags Projects:OpeningsV2
     * @name GetOpeningStatusesV2
     * @summary Get opening kanban statuses
     * @request GET:/v2/opening/statuses
     * @secure
     * @response `200` `(OpeningKanbanStatusV2)[]` OK
     * @response `500` `Error`
     */
    getOpeningStatusesV2: (params: RequestParams = {}) =>
      this.request<OpeningKanbanStatusV2[], Error>({
        path: `/v2/opening/statuses`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns the list of configured candidate kanban statuses for the tenant, ordered by position.
     *
     * @tags Projects:OpeningsV2
     * @name GetCandidateStatusesV2
     * @summary Get candidate kanban statuses
     * @request GET:/v2/opening/candidate-statuses
     * @secure
     * @response `200` `(CandidateKanbanStatusV2)[]` OK
     * @response `403` `Error`
     * @response `500` `Error`
     */
    getCandidateStatusesV2: (params: RequestParams = {}) =>
      this.request<CandidateKanbanStatusV2[], Error>({
        path: `/v2/opening/candidate-statuses`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * @description Returns all openings for the given projectlike (project or opportunity) with their candidates and contractees. For openings without a contractee, each candidate's availability is calculated per interval (same interval approach as the projectlike_allocation endpoint) over the requested date range.
     *
     * @tags Projects:OpeningsV2
     * @name GetProjectlikeOpeningsV2
     * @summary Get openings for a projectlike with per-candidate availability
     * @request GET:/v2/projectlike/id/{id}/openings
     * @secure
     * @response `200` `ProjectlikeOpeningsResponseV2` OK
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getProjectlikeOpeningsV2: (
      id: string,
      query: {
        /**
         * Start date for the availability range (inclusive). Format YYYY-MM-DD.
         * @format date
         */
        startDate: string;
        /**
         * End date for the availability range (exclusive). Format YYYY-MM-DD.
         * @format date
         */
        endDate: string;
        /**
         * The interval type for grouping candidate availability. Default is month.
         * @default "month"
         */
        intervalType?: "week" | "month";
      },
      params: RequestParams = {},
    ) =>
      this.request<ProjectlikeOpeningsResponseV2, Error>({
        path: `/v2/projectlike/id/${id}/openings`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
 * No description
 *
 * @tags Core Data:Teams
 * @name GetTeams
 * @summary List teams
 * @request GET:/v2/teams
 * @secure
 * @response `200` `{
    data: (TeamResponse)[],
    pagination: PaginationInfo,

}` List of teams
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getTeams: (
      query?: {
        /** @default 100 */
        limit?: number;
        /** @default 0 */
        offset?: number;
        /** @default "createdAt" */
        sortBy?: "createdAt" | "updatedAt" | "name";
        /** @default "desc" */
        orderBy?: "asc" | "desc";
        /**
         * JSON filter string. Supported fields: id, externalId, name, description, leadId, parentId, createdAt, updatedAt, startDate, endDate, searchText.
         *
         * Example to find by externalId: `{"externalId":{"equals":"TEAM-001"}}`
         * Example to search by name: `{"searchText":"Engineering"}`
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data: TeamResponse[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v2/teams`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name CreateTeam
     * @summary Create a new team
     * @request POST:/v2/teams
     * @secure
     * @response `201` `TeamResponse` Team created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `500` `Error`
     */
    createTeam: (data: TeamCreateRequest, params: RequestParams = {}) =>
      this.request<TeamResponse, Error>({
        path: `/v2/teams`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name GetTeamById
     * @summary Get team by ID
     * @request GET:/v2/teams/{id}
     * @secure
     * @response `200` `TeamResponse` Team details
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamById: (id: string, params: RequestParams = {}) =>
      this.request<TeamResponse, Error>({
        path: `/v2/teams/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name UpdateTeamById
     * @summary Update team
     * @request PATCH:/v2/teams/{id}
     * @secure
     * @response `200` `TeamResponse` Team updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateTeamById: (
      id: string,
      data: TeamUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<TeamResponse, Error>({
        path: `/v2/teams/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name DeleteTeamById
     * @summary Delete team
     * @request DELETE:/v2/teams/{id}
     * @secure
     * @response `204` `void` Team deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteTeamById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v2/teams/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name GetTeamManagers
     * @summary List team managers
     * @request GET:/v2/teams/{id}/managers
     * @secure
     * @response `200` `ManagerListResponse` List of team managers
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamManagers: (id: string, params: RequestParams = {}) =>
      this.request<ManagerListResponse, Error>({
        path: `/v2/teams/${id}/managers`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name AddTeamManager
     * @summary Add team manager
     * @request POST:/v2/teams/{id}/managers
     * @secure
     * @response `201` `ManagerResponse` Manager added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    addTeamManager: (
      id: string,
      data: ManagerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerResponse, Error>({
        path: `/v2/teams/${id}/managers`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name UpdateTeamManager
     * @summary Update team manager
     * @request PATCH:/v2/teams/{id}/managers/{managerId}
     * @secure
     * @response `200` `ManagerResponse` Manager updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateTeamManager: (
      id: string,
      managerId: string,
      data: ManagerUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ManagerResponse, Error>({
        path: `/v2/teams/${id}/managers/${managerId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name RemoveTeamManager
     * @summary Remove team manager
     * @request DELETE:/v2/teams/{id}/managers/{managerId}
     * @secure
     * @response `204` `void` Manager removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeTeamManager: (
      id: string,
      managerId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/teams/${id}/managers/${managerId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name GetTeamMembers
     * @summary List team members
     * @request GET:/v2/teams/{id}/members
     * @secure
     * @response `200` `MemberListResponse` List of team members
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamMembers: (id: string, params: RequestParams = {}) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/teams/${id}/members`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name AddTeamMembers
     * @summary Add team members
     * @request POST:/v2/teams/{id}/members
     * @secure
     * @response `201` `MemberListResponse` Members added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addTeamMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/teams/${id}/members`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name SyncTeamMembers
     * @summary Replace all team members
     * @request PUT:/v2/teams/{id}/members
     * @secure
     * @response `200` `MemberListResponse` Members synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncTeamMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<MemberListResponse, Error>({
        path: `/v2/teams/${id}/members`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name RemoveTeamMember
     * @summary Remove team member
     * @request DELETE:/v2/teams/{id}/members/{memberId}
     * @secure
     * @response `204` `void` Member removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeTeamMember: (
      id: string,
      memberId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/teams/${id}/members/${memberId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name GetTeamOfferings
     * @summary List team offerings
     * @request GET:/v2/teams/{id}/offerings
     * @secure
     * @response `200` `OfferingListResponse` List of team offerings
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getTeamOfferings: (id: string, params: RequestParams = {}) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/teams/${id}/offerings`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name AddTeamOfferings
     * @summary Add team offerings
     * @request POST:/v2/teams/{id}/offerings
     * @secure
     * @response `201` `OfferingListResponse` Offerings added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addTeamOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/teams/${id}/offerings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name SyncTeamOfferings
     * @summary Replace all team offerings
     * @request PUT:/v2/teams/{id}/offerings
     * @secure
     * @response `200` `OfferingListResponse` Offerings synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncTeamOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<OfferingListResponse, Error>({
        path: `/v2/teams/${id}/offerings`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Teams
     * @name RemoveTeamOffering
     * @summary Remove team offering
     * @request DELETE:/v2/teams/{id}/offerings/{offeringId}
     * @secure
     * @response `204` `void` Offering removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeTeamOffering: (
      id: string,
      offeringId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v2/teams/${id}/offerings/${offeringId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Get all time reports with option to use snapshot.
     *
     * @tags Reporting:Time Reporting
     * @name GetAllTimeReportsV2
     * @summary Get all time reports with option to use snapshot
     * @request GET:/v2/reporting/time_reporting
     * @secure
     * @response `200` `(TimeReportingResponse)[]` Get all snapshotted time reports
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getAllTimeReportsV2: (
      query: {
        /**
         * Start date in YYYY-MM-DD format, inclusive
         * @format date
         */
        startDate: string;
        /**
         * End date in YYYY-MM-DD format, exclusive
         * @format date
         */
        endDate: string;
        /** Whether to return time reports from snapshot that is updated every night. Snapshot is much more performant, but not always up to date. Missing parameter is treated as false. */
        useSnapshot?: boolean;
        /** The status of the time entry */
        status?: "Saved" | "Submitted" | "Change_Requested" | "Approved";
        /**
         * Company id
         * @format uuid
         */
        companyId?: string;
        /** Company external id */
        companyExternalId?: string;
        /**
         * Customer id
         * @format uuid
         */
        customerId?: string;
        /** Customer external id */
        customerExternalId?: string;
        /**
         * Project id
         * @format uuid
         */
        projectId?: string;
        /** Project external id */
        projectExternalId?: string;
        /**
         * Business unit id
         * @format uuid
         */
        businessUnitId?: string;
        /** Business unit external id */
        businessUnitExternalId?: string;
        /**
         * Team id
         * @format uuid
         */
        teamId?: string;
        /** Team external id */
        teamExternalId?: string;
        /**
         * Employee id
         * @format uuid
         */
        employeeId?: string;
        /** Employee external id */
        employeeExternalId?: string;
        /** Employee email */
        employeeEmail?: string;
        /** Optional offset number used for pagination, i.e 50 would mean to skip the first 50 entries */
        offset?: number;
        /**
         * Optional limit to the amount of entries
         * @max 1000
         */
        limit?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<TimeReportingResponse[], Error>({
        path: `/v2/reporting/time_reporting`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),
  };
  v3 = {
    /**
 * No description
 *
 * @tags Core Data:Companies
 * @name GetCompanies
 * @summary List companies
 * @request GET:/v3/companies
 * @secure
 * @response `200` `{
    data: (CompanyResponse)[],
    pagination: PaginationInfo,

}` List of companies
 * @response `400` `Error`
 * @response `401` `Error`
 * @response `403` `Error`
 * @response `500` `Error`
 */
    getCompanies: (
      query?: {
        /** @default 100 */
        limit?: number;
        /** @default 0 */
        offset?: number;
        /**
         * Field to sort by. `companyType` sorts by company type (joins
         * CompanyDetails); rows missing details sort last. `externalId`
         * sorts by external identifier; rows without one sort last.
         * `parent` sorts by the parent company's name; companies without
         * a parent sort last.
         * @default "createdAt"
         */
        sortBy?:
          | "createdAt"
          | "updatedAt"
          | "name"
          | "companyType"
          | "externalId"
          | "parent";
        /** @default "desc" */
        orderBy?: "asc" | "desc";
        /**
         * JSON filter string. Supported keys:
         *   - id, externalId, name, description, leadId, parentId, addressId — equals / in
         *   - createdAt, updatedAt — timestamp operators
         *   - startDate, endDate — date operators
         *   - companyType — equals / in
         *   - status, size, countryId — equals / in (CompanyDetails)
         *   - offeringId, skillId — equals / in (matches companies linked to the given offering/skill)
         *   - managerId — equals / in (matches companies with the given employee as manager)
         *   - searchText — case-insensitive substring match across name, description, externalId,
         *     businessId, taxCode, and location. For callers with write scope on a row, also matches
         *     internalNotes and manager name.
         *
         * Example to find by externalId: `{"externalId":{"equals":"COMP-001"}}`
         * Example to filter by status and country: `{"status":{"in":["ACTIVE"]},"countryId":{"equals":"FI"}}`
         * Example to search by text: `{"searchText":"Acme"}`
         */
        filter?: string;
      },
      params: RequestParams = {},
    ) =>
      this.request<
        {
          data: CompanyResponse[];
          pagination: PaginationInfo;
        },
        Error
      >({
        path: `/v3/companies`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name CreateCompany
     * @summary Create a new company
     * @request POST:/v3/companies
     * @secure
     * @response `201` `CompanyResponse` Company created successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    createCompany: (data: CompanyCreateRequest, params: RequestParams = {}) =>
      this.request<CompanyResponse, Error>({
        path: `/v3/companies`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyById
     * @summary Get company by ID
     * @request GET:/v3/companies/{id}
     * @secure
     * @response `200` `CompanyResponse` Company details
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyById: (id: string, params: RequestParams = {}) =>
      this.request<CompanyResponse, Error>({
        path: `/v3/companies/${id}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyById
     * @summary Update company
     * @request PATCH:/v3/companies/{id}
     * @secure
     * @response `200` `CompanyResponse` Company updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateCompanyById: (
      id: string,
      data: CompanyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyResponse, Error>({
        path: `/v3/companies/${id}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name DeleteCompanyById
     * @summary Delete company
     * @request DELETE:/v3/companies/{id}
     * @secure
     * @response `204` `void` Company deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    deleteCompanyById: (id: string, params: RequestParams = {}) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyByExternalId
     * @summary Get company by external ID
     * @request GET:/v3/companies/external_id/{external_id}
     * @secure
     * @response `200` `CompanyResponse` Company details
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    getCompanyByExternalId: (externalId: string, params: RequestParams = {}) =>
      this.request<CompanyResponse, Error>({
        path: `/v3/companies/external_id/${externalId}`,
        method: "GET",
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyByExternalId
     * @summary Update company by external ID
     * @request PATCH:/v3/companies/external_id/{external_id}
     * @secure
     * @response `200` `CompanyResponse` Company updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateCompanyByExternalId: (
      externalId: string,
      data: CompanyUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyResponse, Error>({
        path: `/v3/companies/external_id/${externalId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name DeleteCompanyByExternalId
     * @summary Delete company by external ID
     * @request DELETE:/v3/companies/external_id/{external_id}
     * @secure
     * @response `204` `void` Company deleted successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    deleteCompanyByExternalId: (
      externalId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/external_id/${externalId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyManagers
     * @summary List company managers
     * @request GET:/v3/companies/{id}/managers
     * @secure
     * @response `200` `CompanyManagerListResponse` List of company managers
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyManagers: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanyManagerListResponse, Error>({
        path: `/v3/companies/${id}/managers`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name AddCompanyManager
     * @summary Add company manager
     * @request POST:/v3/companies/{id}/managers
     * @secure
     * @response `201` `CompanyManagerResponse` Manager added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    addCompanyManager: (
      id: string,
      data: ManagerCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyManagerResponse, Error>({
        path: `/v3/companies/${id}/managers`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyManager
     * @summary Update company manager
     * @request PATCH:/v3/companies/{id}/managers/{managerId}
     * @secure
     * @response `200` `CompanyManagerResponse` Manager updated successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    updateCompanyManager: (
      id: string,
      managerId: string,
      data: ManagerUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyManagerResponse, Error>({
        path: `/v3/companies/${id}/managers/${managerId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name RemoveCompanyManager
     * @summary Remove company manager
     * @request DELETE:/v3/companies/{id}/managers/{managerId}
     * @secure
     * @response `204` `void` Manager removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeCompanyManager: (
      id: string,
      managerId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}/managers/${managerId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyMembers
     * @summary List company members
     * @request GET:/v3/companies/{id}/members
     * @secure
     * @response `200` `CompanyMemberListResponse` List of company members
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyMembers: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanyMemberListResponse, Error>({
        path: `/v3/companies/${id}/members`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name AddCompanyMembers
     * @summary Add company members
     * @request POST:/v3/companies/{id}/members
     * @secure
     * @response `201` `AddedMembersResponse` Newly added members
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    addCompanyMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<AddedMembersResponse, Error>({
        path: `/v3/companies/${id}/members`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name SyncCompanyMembers
     * @summary Replace all company members
     * @request PUT:/v3/companies/{id}/members
     * @secure
     * @response `200` `CompanyMemberListResponse` Members synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncCompanyMembers: (
      id: string,
      data: MembersCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyMemberListResponse, Error>({
        path: `/v3/companies/${id}/members`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name RemoveCompanyMember
     * @summary Remove company member
     * @request DELETE:/v3/companies/{id}/members/{memberId}
     * @secure
     * @response `204` `void` Member removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeCompanyMember: (
      id: string,
      memberId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}/members/${memberId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * @description Returns a paginated, sortable list of employees whose primary membership is the given company (Employee.companyId). Each row is denormalized with the employee's name, title, seniority, primary team, office, and current business country. **Permissions**: Caller must have read scope on the Company organization unit, AND read scope on the `employee` concept. Results are filtered to the employees the caller is permitted to see.
     *
     * @tags Core Data:Companies
     * @name GetCompanyEmployees
     * @summary List company employees
     * @request GET:/v3/companies/{id}/employees
     * @secure
     * @response `200` `CompanyEmployeeListResponse` List of company employees
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyEmployees: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
        /** Field to sort by. Default is name. */
        sortBy?:
          | "name"
          | "title"
          | "seniority"
          | "team"
          | "office"
          | "businessCountry";
        /** Sort direction. Default is asc. */
        orderBy?: "asc" | "desc";
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanyEmployeeListResponse, Error>({
        path: `/v3/companies/${id}/employees`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyOfferings
     * @summary List company offerings
     * @request GET:/v3/companies/{id}/offerings
     * @secure
     * @response `200` `CompanyOfferingListResponse` List of company offerings
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyOfferings: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanyOfferingListResponse, Error>({
        path: `/v3/companies/${id}/offerings`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name AddCompanyOfferings
     * @summary Add company offerings
     * @request POST:/v3/companies/{id}/offerings
     * @secure
     * @response `201` `AddedOfferingsResponse` Newly added offerings
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `409` `Error`
     * @response `500` `Error`
     */
    addCompanyOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<AddedOfferingsResponse, Error>({
        path: `/v3/companies/${id}/offerings`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name SyncCompanyOfferings
     * @summary Replace all company offerings
     * @request PUT:/v3/companies/{id}/offerings
     * @secure
     * @response `200` `CompanyOfferingListResponse` Offerings synced successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    syncCompanyOfferings: (
      id: string,
      data: OfferingsCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanyOfferingListResponse, Error>({
        path: `/v3/companies/${id}/offerings`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name RemoveCompanyOffering
     * @summary Remove company offering
     * @request DELETE:/v3/companies/{id}/offerings/{offeringId}
     * @secure
     * @response `204` `void` Offering removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeCompanyOffering: (
      id: string,
      offeringId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}/offerings/${offeringId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanySkills
     * @summary List company skills
     * @request GET:/v3/companies/{id}/skills
     * @secure
     * @response `200` `CompanySkillsListResponse` List of skills attached to the company
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanySkills: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<CompanySkillsListResponse, Error>({
        path: `/v3/companies/${id}/skills`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name AddCompanySkill
     * @summary Add a skill to a company
     * @request POST:/v3/companies/{id}/skills
     * @secure
     * @response `201` `CompanySkillReference` Skill added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addCompanySkill: (
      id: string,
      data: CompanySkillCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanySkillReference, Error>({
        path: `/v3/companies/${id}/skills`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name ReplaceCompanySkills
     * @summary Replace the full set of skills attached to a company
     * @request PUT:/v3/companies/{id}/skills
     * @secure
     * @response `200` `CompanySkillsListResponse` Resulting list of skills
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    replaceCompanySkills: (
      id: string,
      data: CompanySkillsReplaceRequest,
      params: RequestParams = {},
    ) =>
      this.request<CompanySkillsListResponse, Error>({
        path: `/v3/companies/${id}/skills`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name RemoveCompanySkill
     * @summary Remove a skill from a company
     * @request DELETE:/v3/companies/{id}/skills/{skillId}
     * @secure
     * @response `204` `void` Skill removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeCompanySkill: (
      id: string,
      skillId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}/skills/${skillId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name GetCompanyExternalLinks
     * @summary List company external links
     * @request GET:/v3/companies/{id}/external-links
     * @secure
     * @response `200` `ExternalLinkListResponse` List of external links attached to the company
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    getCompanyExternalLinks: (
      id: string,
      query?: {
        /**
         * Maximum number of items to return. If not specified, returns all results.
         * @min 1
         * @max 1000
         */
        limit?: number;
        /**
         * Number of items to skip (for pagination)
         * @min 0
         * @default 0
         */
        offset?: number;
      },
      params: RequestParams = {},
    ) =>
      this.request<ExternalLinkListResponse, Error>({
        path: `/v3/companies/${id}/external-links`,
        method: "GET",
        query: query,
        secure: true,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name AddCompanyExternalLink
     * @summary Add an external link to a company
     * @request POST:/v3/companies/{id}/external-links
     * @secure
     * @response `201` `ExternalLinkResponse` External link added successfully
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    addCompanyExternalLink: (
      id: string,
      data: ExternalLinkCreateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExternalLinkResponse, Error>({
        path: `/v3/companies/${id}/external-links`,
        method: "POST",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name ReplaceCompanyExternalLinks
     * @summary Replace the full set of external links attached to a company
     * @request PUT:/v3/companies/{id}/external-links
     * @secure
     * @response `200` `ExternalLinkListResponse` Resulting list of external links
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    replaceCompanyExternalLinks: (
      id: string,
      data: ExternalLinksReplaceRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExternalLinkListResponse, Error>({
        path: `/v3/companies/${id}/external-links`,
        method: "PUT",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name UpdateCompanyExternalLink
     * @summary Update a company external link
     * @request PATCH:/v3/companies/{id}/external-links/{linkId}
     * @secure
     * @response `200` `ExternalLinkResponse` External link updated
     * @response `400` `Error`
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    updateCompanyExternalLink: (
      id: string,
      linkId: string,
      data: ExternalLinkUpdateRequest,
      params: RequestParams = {},
    ) =>
      this.request<ExternalLinkResponse, Error>({
        path: `/v3/companies/${id}/external-links/${linkId}`,
        method: "PATCH",
        body: data,
        secure: true,
        type: ContentType.Json,
        format: "json",
        ...params,
      }),

    /**
     * No description
     *
     * @tags Core Data:Companies
     * @name RemoveCompanyExternalLink
     * @summary Remove an external link from a company
     * @request DELETE:/v3/companies/{id}/external-links/{linkId}
     * @secure
     * @response `204` `void` External link removed successfully
     * @response `401` `Error`
     * @response `403` `Error`
     * @response `404` `Error`
     * @response `500` `Error`
     */
    removeCompanyExternalLink: (
      id: string,
      linkId: string,
      params: RequestParams = {},
    ) =>
      this.request<void, Error>({
        path: `/v3/companies/${id}/external-links/${linkId}`,
        method: "DELETE",
        secure: true,
        ...params,
      }),
  };
}
