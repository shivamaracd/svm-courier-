import { MenuItem } from './menu.model';

export const MENU: MenuItem[] =
  [

    {
      label: 'Workspace',
      icon: 'home',
      link: '/dashboard'
    },

    {
      label: 'Users & Permissions',
      icon: 'users',
      link: '/team/team',
    },
    {
      label: 'Client',
      icon: 'user',
      link: '/client/client',
    },
    {
      label: 'Branch',
      icon: 'calendar',
      link: '/branch/branch',
    },
    {
      label: 'Vendor',
      icon: 'users',
      link: '/vander/vander',
    },
    {
      label: 'Booking Master',
      icon: 'calendar',
      subItems: [
        {
          label: 'Booking',
          link: '/shipment/add',
        },
        {
          label: 'Booking Import',
          link: '/shipment/import'
        },
        {
          label: 'Booking Report',
          link: '/shipment/shipment'
        },
        {
          label: 'Booking Update',
          link: '/shipment/update'
        },
      ]
    },

    {
      label: 'Manifest Master',
      icon: 'file-text',
      // link: '/manifest/manifest',
      subItems: [
        {
          label: 'Manifest to Forworder',
          link: '/manifests/manifest-to-forworder',
        },
        {
          label: 'Manifest to Branch',
          link: '/manifests/manifest-to-branch',
        },
        {
          label: 'Manifest DRS',
          link: '/manifests/manifest-to-drs',
        }
      ]
    },
    {
      label: 'Delivery Master',
      icon: 'truck',
      // link: '/delivery/delivery',
      subItems: [
        {
          label: 'Delivery',
          link: '/delivery/add',
        },
        {
          label: 'Delivery Import',
          link: '/delivery/delivery-import'
        },
        {
          label: 'Delivery Update',
          link: '/delivery/delivery-update'
        }
      ]
    },

    {
      label: 'Report',
      icon: 'bar-chart-2',
      subItems: [
        {
          label: 'Pickup Report',
          link: '/report/picup-report',
        },
        {
          label: 'MIS Report',
          link: '/report/mis-report'
        },
        {
          label: 'Status Report',
          link: '/report/status-report'
        }
      ]
      // link: '/report/report',
    },
    {
      label: 'Print',
      icon: 'printer',
      subItems: [
        {
          label: 'Receipt Report Print',
          link: '/report/pickup-report-print',
        },
        {
          label: 'MIS Report Print',
          link: '/report/mis-report-print'
        },
        {
          label: 'DRS Print',
          link: '/report/drs-report'
        }
      ]
      // link: '/report/report',
    },
    {
      label: 'Views',
      icon: 'eye',
      link: '/report/deliveries',
    },

  ];

export const COMPANY: MenuItem[] = [
  {
    label: 'Workspace',
    icon: 'home',
    link: '/dashboard'
  },

  {
    label: 'Users & Permissions',
    icon: 'users',
    link: '/team/team',
  },
  {
    label: 'Client',
    icon: 'user',
    link: '/client/client',
  },

  {
    label: 'Vendor',
    icon: 'users',
    link: '/vander/vander',
  },
  {
    label: 'Booking Master',
    icon: 'calendar',
    subItems: [
      {
        label: 'Booking',
        link: '/shipment/add',
      },
      {
        label: 'Booking Import',
        link: '/shipment/import'
      },
      {
        label: 'Booking Report',
        link: '/shipment/shipment'
      },
      {
        label: 'Booking Update',
        link: '/shipment/update'
      },
    ]
  },

  {
    label: 'Manifest Master',
    icon: 'file-text',
    // link: '/manifest/manifest',
    subItems: [
      {
        label: 'Manifest to Forworder',
        link: '/manifests/manifest-to-forworder',
      },
      {
        label: 'Manifest to Branch',
        link: '/manifests/manifest-to-branch',
      },
      {
        label: 'Manifest DRS',
        link: '/manifests/manifest-to-drs',
      }
    ]
  },
  {
    label: 'Delivery Master',
    icon: 'truck',
    // link: '/delivery/delivery',
    subItems: [
      {
        label: 'Delivery',
        link: '/delivery/add',
      },
      {
        label: 'Delivery Import',
        link: '/delivery/delivery-import'
      },
      {
        label: 'Delivery Update',
        link: '/delivery/delivery-update'
      }
    ]
  },

  {
    label: 'Report',
    icon: 'bar-chart-2',
    subItems: [
      {
        label: 'Pickup Report',
        link: '/report/picup-report',
      },
      {
        label: 'MIS Report',
        link: '/report/mis-report'
      },
      {
        label: 'Status Report',
        link: '/report/status-report'
      }
    ]
    // link: '/report/report',
  },
  {
    label: 'Print',
    icon: 'printer',
    subItems: [
      {
        label: 'Receipt Report Print',
        link: '/report/pickup-report-print',
      },
      {
        label: 'MIS Report Print',
        link: '/report/mis-report-print'
      },
      {
        label: 'DRS Print',
        link: '/report/drs-report'
      }
    ]
    // link: '/report/report',
  },
  {
    label: 'Views',
    icon: 'eye',
    link: '/report/deliveries',
  },
];
