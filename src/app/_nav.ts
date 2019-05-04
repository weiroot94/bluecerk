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
    name: 'Dashboard',
    url: '/dashboard',
    icon: 'icon-speedometer',
    badge: {
      variant: 'info',
      text: 'NEW'
    }
  },
  {
    title: true,
    name: 'Schedule'
  },
  {
    name: 'Equipment',
    url: '/user',
    icon: 'icon-printer'
  },
  {
    name: 'Equipment Type',
    url: '/theme/typography',
    icon: 'icon-wrench'
  },
  {
    title: true,
    name: 'Components'
  },
  {
    name: 'Brand/Manufacturer',
    url: '/user',
    icon: 'icon-note'
  },
  {
    name: 'EquiBuy Blue Tagpment',
    url: '/user',
    icon: 'icon-drop'
  },
  {
    name: 'Subscription Manager',
    url: '/theme/typography',
    icon: 'icon-pencil'
  },
  {
    title: true,
    name: 'Components'
  },
  {
    name: 'Data Entry',
    url: '/user',
    icon: 'icon-list'
  },
  
  {
    name: 'Email Schedule',
    url: '/google-maps',
    icon: 'icon-envelope',
  
  }, 
  {
    name: 'Subscribe',
    url: '/google-maps',
    icon: 'icon-map',
  
  }, 
  {
    name: 'Group',
    url: '/google-maps',
    icon: 'icon-map',
  
  }, 
  {
    name: 'Technician Manager',
    url: '/google-maps',
    icon: 'icon-user-follow',
   
  }, 
  {
    name: 'Technician',
    url: '/google-maps',
    icon: 'icon-user',
  
  }, 
  {
    name: 'Technician List',
    url: '/google-maps',
    icon: 'icon-map',
   
  }, 
  {
    name: 'Company',
    url: '/tech_manager/customer',
    icon:'',
},
  {
    name: 'Pages',
    url: '/pages',
    icon: 'icon-star',
    children: [
      {
        name: 'Login',
        url: '/login',
        icon: 'icon-star'
      },
      {
        name: 'Access',
        url: '/access',
        icon: 'icon-star'
      },
      {
        name: 'Register',
        url: '/register',
        icon: 'icon-star'
      },
      {
        name: 'Error 404',
        url: '/404',
        icon: 'icon-star'
      },
      {
        name: 'Error 500',
        url: '/500',
        icon: 'icon-star'
      }
    ]
  },
  {
    name: 'Disabled',
    url: '/dashboard',
    icon: 'icon-ban',
    badge: {
      variant: 'secondary',
      text: 'NEW'
    },
    attributes: {disabled: true},
  },
  {
    name: 'Apps',
    url: '/apps',
    icon: 'icon-layers',
    children: [
      {
        name: 'Invoicing',
        url: '/apps/invoicing',
        icon: 'icon-speech',
        children: [
          {
            name: 'Invoice',
            url: '/apps/invoicing/invoice',
            icon: 'icon-speech',
            badge: {
              variant: 'danger',
              text: 'PRO'
            }
          }
        ]
      },
      {
        name: 'Email',
        url: '/apps/email',
        icon: 'icon-speech',
        children: [
          {
            name: 'Inbox',
            url: '/apps/email/inbox',
            icon: 'icon-speech',
            badge: {
              variant: 'danger',
              text: 'PRO'
            }
          },
          {
            name: 'Message',
            url: '/apps/email/message',
            icon: 'icon-speech',
            badge: {
              variant: 'danger',
              text: 'PRO'
            }
          },
          {
            name: 'Compose',
            url: '/apps/email/compose',
            icon: 'icon-speech',
            badge: {
              variant: 'danger',
              text: 'PRO'
            }
          }
        ]
      }
    ]
  }
];

