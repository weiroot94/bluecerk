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
    // badge: {
    //   variant: "info",
    //   text: "NEW"
    // }
  },
  {
    title: true,
    name: "People"
  },
  {
    name: "Technicians",
    url: "/tech",
    icon: "icon-user"
  },
  {
    name: "Managers",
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
    name: "Customer Equipment List",
    url: "/equipment",
    icon: "icon-wrench"
  },
  {
    name: "Equipment Type",
    url: "/type",
    icon: "icon-wrench"
  },
  {
    name: "Brand",
    url: "/brand",
    icon: "icon-pencil"
  },
  {
    name: "Customer List",
    url: "/customer",
    icon: "icon-user"
  },
  // {
  //   name: "Customer List",
  //   url: "/user",
  //   icon: "icon-user"
  // },
  {
    name: "Create Work Order",
    url: "/google-maps",
    icon: "icon-envelope"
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
    name: "Profile",
    url: "/profile",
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
    name: 'Inventory',
    url: '/inventory',
    icon: "icon-list"
  },
  {
    name: "Update Payment Methods",
    url: "/google-maps",
    icon: "icon-envelope"
  },
];

export const navItemsManufacture: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    // badge: {
    //   variant: "info",
    //   text: "NEW"
    // }
  },
  {
    title: true,
    name: "Welcome"
  },
  {
    name: "Welcome",
    url: "/manufacture/welcome",
    icon: "icon-user-follow"
  },
  {
    name: "Equipment",
    url: "/manufacture/main",
    icon: "icon-printer"
  },
  {
    name: "Profile",
    url: "/manufacture/profile",
    icon: "icon-organization"
  },
];

export const navItemsGym: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    // badge: {
    //   variant: "info",
    //   text: "NEW"
    // }
  },
  {
    title: true,
    name: "Welcome"
  },
  {
    name: "Welcome",
    url: "/gym/welcome",
    icon: "icon-user-follow"
  },
  {
    name: "Gym",
    url: "/gym/main",
    icon: "icon-printer"
  },
  {
    name: "Profile",
    url: "/gym/profile",
    icon: "icon-organization"
  },
  {
    name: "Fitness Manager",
    url: "/gym/fitness_manager",
    icon: "icon-organization"
  },
  {
    name: 'Personal Trainer',
    url: '/gym/gym_personal_trainer',
    icon: "",
  }
];
const Gym = {
  text: 'Dashboard',
  link: '/gym/dashboard',
  icon: 'icon-home',
  submenu: [
    {
      text: 'Welcome',
      translate: 'sidebar.content.WELCOME',
      link: '/gym/welcome',
    },
    {
      text: 'Gym',
      translate: 'sidebar.content.GYM',
      link: '/gym/main',
    },
    {
      text: 'Profile',
      translate: 'sidebar.content.PROFILE',
      link: '/gym/profile',
    },
    {
      text: 'Fitness Manager',
      translate: 'sidebar.content.FitnessManager',
      link: '/gym/fitness_manager',
    },
    {
      text: 'Personal Trainer',
      translate: 'sidebar.content.GYMPERSONALTRAINER',
      link: '/gym/gym_personal_trainer',
    }
  ]
};

export const navItemsTechManager: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    // badge: {
    //   variant: "info",
    //   text: "NEW"
    // }
  },
  {
    title: true,
    name: "Technician List"
  },
  {
    name: "Technician List",
    url: "/tech_manager",
    icon: "icon-user-follow"
  },
  {
    name: "Equipment",
    url: "/tech_manager/equipment",
    icon: "icon-printer"
  },
  {
    name: "Company",
    url: "/tech_manager/customer",
    icon: "icon-organization"
  },
  {
    name: "Schedule",
    url: "/tech_manager/schedule",
    icon: "icon-user"
  },
  {
    name: "Subscription Manager",
    url: "/tech_manager/subscription",
    icon: "icon-user-follow"
  },
  {
    name: 'Buy Blue Tag',
    url: '/tech_manager/buytag',
    icon: "icon-list"
},
{
  name: "Schedule",
  url: "/tech_manager/schedule",
  icon: "icon-user"
},
  {
    name: "Equipment Type",
    url: "/tech_manager/type",
    icon: "icon-user"
  },
  {
    name: "Brand/Manufacturer",
    url: "/tech_manager/brand",
    icon: "icon-note"
  },
  {
    name: "Subscribe",
    url: "/tech_manager/unsubscribe",
    icon: "icon-organization"
  },
  {
    name: 'Inventory',
    url: '/inventory',
    icon: "icon-list"
  },
  {
    name: "Profile",
    url: "/tech_manager/profile",
    icon: "icon-organization"
  },
];


export const navTech: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    // badge: {
    //   variant: "info",
    //   text: "NEW"
    // }
  },
  // {
  //   title: true,
  //   name: "Admin"
  // },
  // {
  //   name: "Roles",
  //   url: "/roles",
  //   icon: "icon-user"
  // },

  // {
  //   name: "Roles",
  //   url: "/roles",
  //   icon: "icon-user"
  // },
  {
// <<<<<<< HEAD
// =======
    title: true,
    name: "People"
  },
  {
// >>>>>>> f545aec7c828cca1c5bbf390e9f5db75b928f1b6
    name: "Groups",
    url: "/group",
    icon: "icon-user"
  },
  // {
  //   name: "Manager Groups",
  //   url: "/manager-group",
  //   icon: "icon-user"
  // },
  // {
  //   name: "Manager Groups",
  //   url: "/group-manager",
  //   icon: "icon-user"
  // },
  {
    name: "Technicians",
    url: "/tech",
    icon: "icon-user"
  },
  {
    name: "Managers",
    url: "/manager",
    icon: "icon-user-follow"
  },

 
  // {
  //   name: "Add",
  //   url: "/manager",
  //   icon: "icon-note"
  // },
  {
    title: true,
    name: "Equipment"
  },
  // {
  //   name: "Customer Equipment List",
  //   url: "/equipment",
  //   icon: "icon-wrench"
  // },
  {
    name: "Equipment Type",
    url: "/type",
    icon: "icon-wrench"
  },
  {
    name: "Brand",
    url: "/brand",
    icon: "icon-pencil"

  },
  // {
  //   name: "Assign Brand",
  //   url: "/assignbrand",
  //   icon: "icon-pencil"

  // },
  {
    title: true,
    name: "Customers"
  },
  // {
  //   name: "Customer Equipment List",
  //   url: "/equipment",
  //   icon: "icon-wrench"
  // },
  // {
  //   name: "Email Shedule",
  //   url: "/email-schedule",
  //   icon: "icon-user"
  // },
  {
    name: "Customer List",
    url: "/customer",
    icon: "icon-user"
  },
  {
    name: "Schedule",
    url: "/visitlist",
     icon: "icon-user"
},
  // {
  //   name: "Group",
  //   url: "/group",
  //   icon: "icon-user"
  // },
  {
    title: true,
    name: "Tags"
  },
  {
    name: "Purchased Tags",
    url: "/manager",
    icon: "icon-list"
  },
  {
    name: 'Buy Blue Tag',
    url: '/buytag',
    icon: "icon-list"
  },

  // {
  //   title: true,
  //   name: "Profile"
  // },     
  // {
  //   name: "Profile",
  //   url: "/profile",
  //   icon: "icon-envelope"
  // },
  // {
  //   name: "Change password",
  //   url: "/changepassword",
  //   icon: "icon-envelope"
  // },
  // {
  //   name: "Groups",
  //   url: "/group",
  //   icon: "icon-user"
  // },
  // {
  //   title: true,
  //   name: "Billing"
  // },

  // {
  //   title: true,
  //   name: "Profile"
  // },     
//  f545aec7c828cca1c5bbf390e9f5db75b928f1b6
  {
    title: true,
    name: "Admin"
  },
  {
        name: "Admin",
        url: "/admin",
        icon: "icon-user"
      },
  // {
// <<<<<<< HEAD
  //   name: "Roles",
  //   url: "/roles",
// =======
  //   name: "Change password",
  //   url: "/changepassword",
  //   icon: "icon-envelope"
  // },
  // {
  //   name: "Groups",
  //   url: "/group",
// >>>>>>> f545aec7c828cca1c5bbf390e9f5db75b928f1b6
  //   icon: "icon-user"
  // },

  // {
  //   name: "Company Profile",
  //   url: "/company-profile",
  //   icon: "icon-list"
  // },
  {
    title: true,
    name: "Inventory"
  },
   {
    name: "Company Inventory",
    url: '/inventory',
    icon: "icon-list"
  },
  // {

  //   name: "Roles",
  //   url: "/roles",
  //   icon: "icon-user"
  // },
  // {
  //   title: true,
  //   name: "Settings"
  // },
  // {
  //   name: "Settings",
  //   url: "/setting",
  // },
// =======
// {
//     name: 'Inventory',
//     url: '/inventory',
//     icon: "icon-list"
//   },
//   {
//     name: "Roles",
//     url: "/roles",
// // >>>>>>> f545aec7c828cca1c5bbf390e9f5db75b928f1b6
//     icon: "icon-user"
//   }

];

// export const navMainItems: NavData[] = [
//   {
//     name: "Dashboard",
//     url: "/dashboard",
//     icon: "icon-speedometer",
//     badge: {
//       variant: "info",
//       text: "NEW"
//     }
//   },
//   {
//     title: true,
//     name: "Equipment"
//   },
//   {
//     name: "Brand",
//     url: "/brand",
//     icon: "icon-pencil"
//   },

// ];
