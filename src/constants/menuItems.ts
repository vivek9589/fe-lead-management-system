export const MENU_ITEMS = [
    { 
      id: 'dashboard', 
      icon: 'Home', 
      label: 'Dashboard', 
      path: '/' 
    },
    { 
      id: 'master', 
      icon: 'Target', 
      label: 'Master', 
      path: '/master',
      submenu: [
        'Lead For',
        'Lead Source',
        'Role Master',
        'Employee',
        'Sub Status',
        'Reference',
        'Custom Fields',
        'Email Templates'
      ]
    },
    // { 
    //   id: 'contacts', 
    //   icon: 'BookOpen', 
    //   label: 'Manage Contacts', 
    //   path: '/contacts',
    //   submenu: ['All Contacts', 'Import Contacts', 'Export Contacts']
    // },
    { 
      id: 'leads', 
      icon: 'Users', 
      label: 'Manage Leads', 
      path: '/leads',
      submenu: [
        'All Leads',
        'New Lead Follow-ups',
        'Repeat Follow-ups',
        'Today Follow-ups',
        'Transfer/Bulk Leads',
        'Transferred Leads',
        'Leads Allocated'
      ]
    },
    // { 
    //   id: 'tasks', 
    //   icon: 'ClipboardList', 
    //   label: 'Manage Tasks', 
    //   path: '/tasks',
    //   submenu: ['All Tasks', 'My Tasks', 'Team Tasks', 'Completed Tasks']
    // },
    // { 
    //   id: 'whatsapp', 
    //   icon: 'MessageSquare', 
    //   label: 'Whatsapp Module', 
    //   path: '/whatsapp' 
    // },
    // { 
    //   id: 'reminders', 
    //   icon: 'Bell', 
    //   label: 'Reminders Module', 
    //   path: '/reminders' 
    // },
    // { 
    //   id: 'attendance', 
    //   icon: 'Clock', 
    //   label: 'Time & Attendance', 
    //   path: '/attendance' 
    // },
    // { 
    //   id: 'connect', 
    //   icon: 'Link', 
    //   label: 'Connect', 
    //   path: '/connect' 
    // },
    // { 
    //   id: 'reports', 
    //   icon: 'FileText', 
    //   label: 'Reports', 
    //   path: '/reports' 
    // },
  ];