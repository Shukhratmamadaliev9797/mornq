export type Family = {
  id: string;
  headName: string;
  membersCount: number;
  regionId: string;
  address: string;
  phone: string;
  status: "active" | "at-risk" | "inactive";
};

export type HelpType = {
  id: string;
  name: string;
  description: string;
  budgetCode: string;
};

export type Employee = {
  id: string;
  fullName: string;
  role: string;
  regionId: string;
  phone: string;
  status: "active" | "on-leave";
};

export type Task = {
  id: string;
  title: string;
  assigneeId: string;
  familyId: string;
  dueDate: string;
  priority: "low" | "medium" | "high";
  status: "todo" | "in-progress" | "done";
};

export type Visit = {
  id: string;
  familyId: string;
  employeeId: string;
  date: string;
  notes: string;
  status: "submitted" | "pending-review";
};

export type Region = {
  id: string;
  name: string;
  manager: string;
  familiesCount: number;
};

export type Notification = {
  id: string;
  title: string;
  message: string;
  createdAt: string;
  read: boolean;
  type: "info" | "warning" | "success";
};

export type LoginPageContent = {
  title: string;
  subtitle: string;
  form: {
    heading: string;
    description: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    forgotPasswordLabel: string;
    submitLabel: string;
    separatorLabel: string;
    telegramLabel: string;
  };
  supportText: string;
  supportLinkLabel: string;
  legalText: string;
  emblemUrl: string;
  languages: {
    code: string;
    label: string;
    isActive?: boolean;
  }[];
};
