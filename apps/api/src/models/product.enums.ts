// // apps/api/src/models/product.enums.ts

// export enum ProductType {
//     FULL_ACCESS = 'full_access',
//     VISITS = 'visits',
//     TIME_BASED = 'time_based',
//     CLASS_BASED = 'class_based',
//     CLASS_SESSION = 'class_session',
//     PERSONAL_TRAINING = 'personal_training',
//     MERCHANDISE = 'merchandise',
// }

// export enum DurationType {
//     ONGOING = 'ongoing',
//     LIMITED_TIME = 'limited_time',
//     PERIODIC = 'periodic',
// }

// export enum BillingType {
//     ONE_TIME = 'one_time',
//     RECURRING = 'recurring',
// }

// export enum BillingInterval {
//     WEEKLY = 'weekly',
//     BI_WEEKLY = 'bi_weekly',
//     MONTHLY = 'monthly',
//     QUARTERLY = 'quarterly',
//     SEMI_ANNUALLY = 'semi_annually',
//     ANNUALLY = 'annually',
// }

// export enum PeriodUnit {
//     DAYS = 'days',
//     WEEKS = 'weeks',
//     MONTHS = 'months',
//     YEARS = 'years',
// }

// export enum DifficultyLevel {
//     BEGINNER = 'beginner',
//     INTERMEDIATE = 'intermediate',
//     ADVANCED = 'advanced',
// }

// // Labels for UI display
// export const ProductTypeLabels: Record<ProductType, string> = {
//     [ProductType.FULL_ACCESS]: 'Full Access Membership',
//     [ProductType.VISITS]: 'Visits Package',
//     [ProductType.TIME_BASED]: 'Time-Based Membership',
//     [ProductType.CLASS_BASED]: 'Class Package',
//     [ProductType.CLASS_SESSION]: 'Single Class',
//     [ProductType.PERSONAL_TRAINING]: 'Personal Training',
//     [ProductType.MERCHANDISE]: 'Merchandise',
// };

// export const DurationTypeLabels: Record<DurationType, string> = {
//     [DurationType.ONGOING]: 'Ongoing',
//     [DurationType.LIMITED_TIME]: 'Limited Time',
//     [DurationType.PERIODIC]: 'Periodic',
// };

// export const BillingTypeLabels: Record<BillingType, string> = {
//     [BillingType.ONE_TIME]: 'One-Time Payment',
//     [BillingType.RECURRING]: 'Recurring Subscription',
// };

// export const BillingIntervalLabels: Record<BillingInterval, string> = {
//     [BillingInterval.WEEKLY]: 'Weekly',
//     [BillingInterval.BI_WEEKLY]: 'Bi-Weekly',
//     [BillingInterval.MONTHLY]: 'Monthly',
//     [BillingInterval.QUARTERLY]: 'Quarterly',
//     [BillingInterval.SEMI_ANNUALLY]: 'Semi-Annually',
//     [BillingInterval.ANNUALLY]: 'Annually',
// };

// export const PeriodUnitLabels: Record<PeriodUnit, string> = {
//     [PeriodUnit.DAYS]: 'Days',
//     [PeriodUnit.WEEKS]: 'Weeks',
//     [PeriodUnit.MONTHS]: 'Months',
//     [PeriodUnit.YEARS]: 'Years',
// };

// export const DifficultyLevelLabels: Record<DifficultyLevel, string> = {
//     [DifficultyLevel.BEGINNER]: 'Beginner',
//     [DifficultyLevel.INTERMEDIATE]: 'Intermediate',
//     [DifficultyLevel.ADVANCED]: 'Advanced',
// };

// // Options for dropdowns/selects
// export const ProductTypeOptions = Object.values(ProductType).map(type => ({
//     value: type,
//     label: ProductTypeLabels[type],
// }));

// export const DurationTypeOptions = Object.values(DurationType).map(type => ({
//     value: type,
//     label: DurationTypeLabels[type],
// }));

// export const BillingTypeOptions = Object.values(BillingType).map(type => ({
//     value: type,
//     label: BillingTypeLabels[type],
// }));

// export const BillingIntervalOptions = Object.values(BillingInterval).map(interval => ({
//     value: interval,
//     label: BillingIntervalLabels[interval],
// }));

// export const PeriodUnitOptions = Object.values(PeriodUnit).map(unit => ({
//     value: unit,
//     label: PeriodUnitLabels[unit],
// }));

// export const DifficultyLevelOptions = Object.values(DifficultyLevel).map(level => ({
//     value: level,
//     label: DifficultyLevelLabels[level],
// }));

// // Common categories
// export const ProductCategories = [
//     'membership',
//     'class_pack',
//     'personal_training',
//     'group_class',
//     'workshop',
//     'merchandise',
//     'equipment',
//     'nutrition',
// ] as const;

// // Facility access options
// export const FacilityAccessOptions = [
//     'gym',
//     'pool',
//     'sauna',
//     'steam_room',
//     'classroom',
//     'basketball_court',
//     'track',
//     'climbing_wall',
// ] as const;

// // Days of week for scheduling
// export const WeekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'] as const;
// export const WeekDayLabels: Record<string, string> = {
//     'MON': 'Monday',
//     'TUE': 'Tuesday',
//     'WED': 'Wednesday',
//     'THU': 'Thursday',
//     'FRI': 'Friday',
//     'SAT': 'Saturday',
//     'SUN': 'Sunday',
// };



//new simple code 

// apps/api/src/models/product.enums.ts - SIMPLIFIED VERSION
export enum ProductType {
    MEMBERSHIP = 'membership',
    CLASS = 'class',
    PRODUCT = 'product'
}

export enum DurationType {
    ONGOING = 'ongoing',
    LIMITED_TIME = 'limited_time'
}

export enum BillingType {
    ONE_TIME = 'one_time',
    RECURRING = 'recurring'
}

export enum BillingInterval {
    MONTHLY = 'monthly',
    YEARLY = 'yearly'
}

// That's it! Remove everything else for now.