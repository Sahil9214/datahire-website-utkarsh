export interface TechnicalRoleData {
  title: string;
  widthClass: string;
  iconName: "database" | "cpu" | "cloud" | "bar-chart";
}

export const TECHNICAL_ROLES: TechnicalRoleData[] = [
  {
    title: "Data Engineering",
    widthClass: "md:w-[225px]",
    iconName: "database",
  },
  {
    title: "AI & Machine Learning",
    widthClass: "md:w-[268px]",
    iconName: "cpu",
  },
  {
    title: "Cloud & DevOps",
    widthClass: "md:w-[217px]",
    iconName: "cloud",
  },
  {
    title: "Data Analytics",
    widthClass: "md:w-[203px]",
    iconName: "bar-chart",
  },
];
