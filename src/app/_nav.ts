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
    url: "/group",
    icon: "icon-organization"
  },
  {
    name: "Scheduler",
    url: "/theme/typography",
    icon: "icon-wrench"
  },

  //new api

  {
    name: "Office Admin",
    url: "/officeadmin",
    icon: "icon-user-follow"
  },

  //new api
  {
    name: "New User",
    url: "/newuser",
    icon: "icon-user"
  },
  //new api
  {
    name: "Schedule",
    url: "/visitlist",
     icon: "fa fa-calendar"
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
    url: "/customerlist",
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
    url: "/customerlist",
    icon: "icon-user"
  },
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

  //new api
   {
    name: "Company Profile",
    url: "/company-profile",
    icon: "icon-list"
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

export const navTech: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
  },
  {
    name: 'People',
    url: '/people',
    icon: "icon-user",
    children: [
      {
          name: "Groups",
          url: "/people/group",
          icon: "fa fa-users"
      },
      {
        name: "Technicians",
        url: "/people/tech",
        icon: "icon-user"
        
      },
      {
        name: "Managers",
        url: "/people/manager",
        icon: "icon-user-follow"
      },
      {
        name: "Office Admin",
        url: "/people/officeadmin",
        icon: "icon-user-follow"
      },
    ]
  },
  {
    title: true,
    name: "Equipment"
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
    title: true,
    name: "Customers"
  },
  {
    name: "Customer List",
    url: "/customer",
    icon: "icon-list"
  },
  {
    name: "New Customer",
    url: "/newcustomer",
    icon: "icon-user"
  },
  {
    name: "Schedule/Jobs",
    url: "/visitlist",
     icon: "fa fa-calendar"
},
  {
    title: true,
    name: "Tags"
  },
  {
    name: "Purchased Tags",
    url: "/purchasedtag",
    icon: "fa fa-tags"
  },
  {
    name: 'Buy Blue Tag',
    url: '/buytag',
    icon: "icon-tag"
  },
{
  title: true,
  name: "Inventory"
},
 {
  name: "Company Inventory",
  url: '/inventory',
  icon: "fa fa-wrench"
},
  {
    title: true,
    name: "Admin"
  },
  {
        name: "Admin",
        url: "/admin",
        icon: "icon-user"
    },
    {
      name: "New User",
      url: "/newuser",
      icon: "icon-user"
  },
  {
    name: "Chat",
    url: "/chat",
    icon: "icon-user"
},
 

];

// role:3,0
export const MenuSubscriber: NavData[] = [
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
    
  },
  {
    name: "People",
    url: "/people",
    icon: "fa fa-user-circle-o",
    children: [
      {
        name: "Groups",
        url: "/group",
        icon: "fa fa-users"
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
        name: "Office Admin",
        url: "/officeadmin",
        icon: "icon-user-follow"
      }
    ]
  },


  {
    name: "Equipment",
    url: "/equipments",
    icon: "fa fa-legal",
    children: [
      {
        name: "Equipment Type",
        url: "/type",
        icon: "icon-wrench"
      },
      {
        name: "Brand",
        url: "/brand",
        icon: "icon-pencil"
      }
    ]
  },


  {
    name: "Customers",
    url: "/customers",
    icon: "fa fa-address-book-o",
    children: [
      {
        name: "Customer List",
        url: "/customer",
        icon: "icon-list"
      },
      {
        name: "New Customer",
        url: "/newcustomer",
        icon: "icon-user"
      },
      {
        name: "Schedule/Jobs",
        url: "/schedule",
        icon: "fa fa-calendar"
      }
    ]
  },


  {
    name: "Tags",
    icon: "fa fa-tag",
    url: "/tags",
    children: [
      {
        name: "Purchased Tags",
        url: "/purchasedtag",
        icon: "fa fa-tags"
      },
      {
        name: "Buy Blue Tag",
        url: "/buytag",
        icon: "icon-tag"
      }
    ]
  },


  {
    name: "Inventory",
    url: "/inventorys",
    icon: "fa fa-folder-o",
    children: [
      {
        name: "Company Inventory",
        url: "/inventory",
        icon: "fa fa-wrench"
      }
    ]
  },


  {
    name: "Admin",
    url: "/admins",
    icon: "fa fa-cubes",
    children: [
      {
        name: "Admin",
        url: "/admin",
        icon: "icon-user"
      },
      {
        name: "New User",
        url: "/newuser",
        icon: "icon-user"
      },
   
      // {
      //   name: "New Employee",
      //   url: "/newemployee",
      //   icon: "icon-user"
      // }
    ]
  },
  {
    name: "Chat",
    url: "/chat",
    icon: "icon-user"
},

];


//role:1 Technician
export const Menutechnician:NavData[] =[
  {
    name: "Dashboard",
    url: "/dashboard",
    icon: "icon-speedometer",
  },
  {
    name: "Customers",
    url: "/customers",
    icon: "fa fa-address-book-o",
    children: [
      {
        name: "Customer List",
        url: "/customer",
        icon: "icon-list"
      },
      {
        name: "New Customer",
        url: "/newcustomer",
        icon: "icon-user"
      },
      {
        name: "Schedule/Jobs",
        url: "/schedule",
        icon: "fa fa-calendar"
      }
    ]
  },
  // {
  //   name: "Tags",
  //   icon: "fa fa-tag",
  //   children: [
  //     {
  //       name: "Purchased Tags",
  //       url: "/purchasedtag",
  //       icon: "fa fa-tags"
  //     },
  //     {
  //       name: "Buy Blue Tag",
  //       url: "/buytag",
  //       icon: "icon-tag"
  //     }
  //   ]
  // },
  //   {
  //     title: true,
  //     name: "Admin"
  //   },
  //   {
  //         name: "Admin",
  //         url: "/admin",
  //         icon: "icon-user"
  //   },
   ];

  //role:2 Manager
  export const Menumanager: NavData[] = [
    {
      name: "Dashboard",
      url: "/dashboard",
      icon: "icon-speedometer",
    },
    {
      name: "People",
      url: "/people",
      icon: "fa fa-user-circle-o",
      children: [
        {
          name: "Groups",
          url: "/group",
          icon: "fa fa-users"
        },
      ]
    },
    // {
    //   name: "Tags",
    //   icon: "fa fa-tag",
    //   children: [
    //     {
    //       name: "Purchased Tags",
    //       url: "/purchasedtag",
    //       icon: "fa fa-tags"
    //     },
    //     {
    //       name: "Buy Blue Tag",
    //       url: "/buytag",
    //       icon: "icon-tag"
    //     }
    //   ]
    // },
    // {
    //   name: "Admin",
    //   icon: "fa fa-cubes",
    //   children: [
    //     {
    //       name: "Admin",
    //       url: "/admin",
    //       icon: "icon-user"
    //     },
    //   ]
    // }
  ];
// //role:0,1,2
// export const Menutechnician:NavData[] =[
//   {
//     name: "Dashboard",
//     url: "/dashboard",
//     icon: "icon-speedometer",
//   },
//   {
//     name: "Schedule/Jobs",
//     url: "/schedule",
//      icon: "fa fa-calendar"
// },
//   {
//     title: true,
//     name: "Equipment"
//   },
//   {
//     name: "Equipment Type",
//     url: "/type",
//     icon: "icon-wrench"
//   },
//   {
//     name: "Brand",
//     url: "/brand",
//     icon: "icon-pencil"
//   },
//   {
//     name: "Customer List",
//     url: "/customer",
//     icon: "icon-user"
//   },
//   {
//     title: true,
//     name: "Tags"
//   },
//   {
//     name: "Purchased Tags",
//     url: "/purchasedtag",
//     icon: "fa fa-tags"
//   },
//   {
//     name: 'Buy Blue Tag',
//     url: '/buytag',
//     icon: "icon-tag"
//   },
//   {
//     title: true,
//     name: "Inventory"
//   },
//    {
//     name: "Company Inventory",
//     url: '/inventory',
//     icon: "fa fa-wrench"
//   },
//     {
//       title: true,
//       name: "Admin"
//     },
//     {
//           name: "Admin",
//           url: "/admin",
//           icon: "icon-user"
//       },
//       {
//         name: "New User",
//         url: "/newuser",
//         icon: "icon-user"
//     },
//   ];

 //role:4

export const MenuGlobalAdmin:NavData[] =[ 
{
  name: "Dashboard",
  url: "/dashboard",
  icon: "icon-speedometer",
},
{
  name: "Schedule/Jobs",
  url: "/schedule",
   icon: "fa fa-calendar"
},


{
  // title: true,
  name: "Equipment",
  url: "/equipments",
  icon: "fa fa-legal",
  children: [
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
  ]
},


{
  // title: true,
  name: "Tags",
  url: "/tags",
  icon: "fa fa-tag",
  children: [
    {
      name: "Purchased Tags",
      url: "/purchasedtag",
      icon: "fa fa-tags"
    },
  ]
},

{
  name: 'Buy Blue Tag',
  url: '/buytag',
  icon: "icon-tag"
},

{
  // title: true,
  name: "Profile",
  icon: "fa fa-user"
},

  {
    // title: true,
    name: "Inventory",
    url: "/inventorys",
    icon: "fa fa-folder-o",
    children: [
      {
        name: "Company Inventory",
        url: '/inventory',
        icon: "fa fa-wrench"
      },
    ]
  },

  {
    // title: true,
    name: "Admin",
    url: "/admins",
    icon: "fa fa-cubes",
    children: [
      {
            name: "Admin",
            url: "/admin",
            icon: "icon-user"
        },
        {
          name: "New User",
          url: "/newuser",
          icon: "icon-user"
      },
      {
        name: "New Employee",
        url: "/newemployee",
        icon: "icon-user"
      }
    ]
  }
];


