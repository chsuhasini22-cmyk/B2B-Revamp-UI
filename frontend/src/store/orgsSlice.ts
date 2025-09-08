import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Org {
  name: string;
  country: string;
  administrator: string;
  email: string;
  contact: string;
  lifecycle: string;
  color: string;
  initial: string;
}

export interface ColumnConfig {
  key: string;
  label: string;
}

interface OrgsState {
  orgs: Org[];
  visibleColumns: string[];
  columns: ColumnConfig[];
  sortOrder: "asc" | "desc";
  filters: Record<string, string>;
}

// 🔹 Load from localStorage if available
let orgsFromStorage: Org[] | undefined = undefined;
let visibleColumnsFromStorage: string[] | undefined = undefined;

if (typeof window !== 'undefined') {
  const storedOrgs = localStorage.getItem('orgs');
  if (storedOrgs) {
    try {
      orgsFromStorage = JSON.parse(storedOrgs);
    } catch {}
  }

  const storedColumns = localStorage.getItem('visibleColumns');
  if (storedColumns) {
    try {
      visibleColumnsFromStorage = JSON.parse(storedColumns);
    } catch {}
  }
}

const initialState: OrgsState = {
  orgs: orgsFromStorage || [
    {
      name: "Sunnydale Wellness Center",
      country: "United States",
      administrator: "Alex Johnson",
      email: "sunnydale123@gmail.com",
      contact: "(555) 123-4567",
      lifecycle: "Subscribed",
      color: "#F7D358",
      initial: "S",
    },
    {
      name: "Blissful Balance Health Center",
      country: "United States",
      administrator: "Mia Thompson",
      email: "bbhc12@gmail.com",
      contact: "(202) 555-0198",
      lifecycle: "Free trial",
      color: "#58ACFA",
      initial: "B",
    },
  ],
  visibleColumns: visibleColumnsFromStorage || [
    "name",
    "country",
    "administrator",
    "email",
    "contact",
    "lifecycle",
  ],
  columns: [
    { key: "name", label: "Name" }, // 🔹 Added here
    { key: "country", label: "Country" },
    { key: "administrator", label: "Administrator" },
    { key: "email", label: "Email ID" },
    { key: "contact", label: "Contact number" },
    { key: "lifecycle", label: "Organization lifecycle" },
  ],
  sortOrder: "asc",
  filters: {},
};

const orgsSlice = createSlice({
  name: 'orgs',
  initialState,
  reducers: {
    setOrgs(state, action: PayloadAction<Org[]>) {
      state.orgs = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('orgs', JSON.stringify(state.orgs));
      }
    },
    addOrg(state, action: PayloadAction<Org>) {
      state.orgs.push(action.payload);
      if (typeof window !== 'undefined') {
        localStorage.setItem('orgs', JSON.stringify(state.orgs));
      }
    },
    clearOrgs(state) {
      state.orgs = [];
      if (typeof window !== 'undefined') {
        localStorage.setItem('orgs', JSON.stringify(state.orgs));
      }
    },
    setVisibleColumns(state, action: PayloadAction<string[]>) {
      state.visibleColumns = action.payload;
      if (typeof window !== 'undefined') {
        localStorage.setItem('visibleColumns', JSON.stringify(action.payload));
      }
    },
    updateOrgField(state, action: PayloadAction<{ index: number; key: string; value: string }>) {
      const { index, key, value } = action.payload;
      if (state.orgs[index]) {
        (state.orgs[index] as any)[key] = value;
      }
      if (typeof window !== 'undefined') {
        localStorage.setItem('orgs', JSON.stringify(state.orgs));
      }
    },
    setSortOrder(state, action: PayloadAction<"asc" | "desc">) {
      state.sortOrder = action.payload;
    },
    setFilters(state, action: PayloadAction<Record<string, string>>) {
      state.filters = action.payload;
    },
  },
});

export const { 
  setOrgs, 
  addOrg, 
  clearOrgs, 
  setVisibleColumns, 
  updateOrgField, 
  setSortOrder, 
  setFilters 
} = orgsSlice.actions;

export default orgsSlice.reducer;
