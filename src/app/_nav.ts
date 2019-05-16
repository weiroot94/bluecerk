interface NavAttributes {
  [propName: string]: any;
}
interface NavWrapper {
  attributes: NavAttributes;
  element: string;
}
interface NavBadge {
  text: string;
  variant: string;
}
interface NavLabel {
  class?: string;
  variant: string;
}

export interface NavData {
  name?: string;
  url?: string;
  icon?: string;
  badge?: NavBadge;
  title?: boolean;
  children?: NavData[];
  variant?: string;
  attributes?: NavAttributes;
  divider?: boolean;
  class?: string;
  label?: NavLabel;
  wrapper?: NavWrapper;
}

export const navItems: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    badge: {
      variant: "info",
      text: "NEW"
    }
  },
  {
    title: true,
    name: "People"
  },
  {
    name: "Technician List",
    //url: '/user',
    url: "/tech",
    icon: "icon-user"
  },
  {
    name: "Manager List",
    //url: '/theme/typography',
    url: "/manager",
    icon: "icon-user-follow"
  },
  {
    name: "Groups",
    url: "/user",
    icon: "icon-organization"
  },
  {
    name: "Scheduler",
    url: "/theme/typography",
    icon: "icon-wrench"
  },
  {
    name: "Add",
    url: "/theme/typography",
    icon: "icon-note"
  },
  {
    title: true,
    name: "Equipment"
  },
  {
<<<<<<< HEAD
    name: "Equipment List",
    url: "/user",
    icon: "icon-wrench"
  },
  {
    name: "Equipment Type",
    url: "/user",
    icon: "icon-wrench"
  },
  {
    name: "Brand/Manufacturer",
    url: "/theme/typography",
    icon: "icon-pencil"
=======
    name: 'Equipment List',
    //url: '/user',
    url:'/equipment',
    icon: 'icon-wrench'
  },
  {
    name: 'Equipment Type',
    //url: '/user',
    url: '/type',
    icon: 'icon-wrench'
  },
  {
    name: 'Brad/Manufacturer',
    //url: '/theme/typography',
    url:'/brand',
    icon: 'icon-pencil'
>>>>>>> 2d3643804b947ee85a33be9ba47a427711683462
  },
  {
    title: true,
    name: "Customers"
  },
  {
    name: "Customer List",
    url: "/user",
    icon: "icon-user"
  },

  {
    name: "Create Work Order",
    url: "/google-maps",
    icon: "icon-envelope"
  },
  {
    name: "Invoicing (for a later date)",
    url: "/google-maps",
    icon: "icon-map"
  },
  {
    title: true,
    name: "Tags"
  },
  {
    name: "Purchased Tags",
    url: "/user",
    icon: "icon-list"
  },

  {
    name: "Buy Tags",
    url: "/google-maps",
    icon: "icon-envelope"
  },
  {
    title: true,
    name: "Profile"
  },
  {
    name: "Company Profile (company logo, address, etc)",
    url: "/user",
    icon: "icon-list"
  },
  {
<<<<<<< HEAD
    name: "Edit Profile",
    url: "/google-maps",
    icon: "icon-envelope"
  },
=======
    name: 'Edit Profile',
    //url: '/google-maps',
    url: '/profile',
    icon: 'icon-envelope',
  
  }, 
>>>>>>> 2d3643804b947ee85a33be9ba47a427711683462
  {
    name: "Unsubscribe from Emails",
    url: "/google-maps",
    icon: "icon-envelope"
  },
  {
    title: true,
    name: "Billing"
  },
  {
    name: "Subscription Manager",
    url: "/user",
    icon: "icon-list"
  },
  {
    name: "Update Payment Methods",
    url: "/google-maps",
    icon: "icon-envelope"
  },

  {
    name: "Pages",
    url: "/pages",
    icon: "icon-star",
    children: [
      {
        name: "Login",
        url: "/login",
        icon: "icon-star"
      },
      {
        name: "Access",
        url: "/access",
        icon: "icon-star"
      }
    ]
  }
];
