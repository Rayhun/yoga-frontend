import {
  MdOutlineHome,
  MdHome,
  MdSubscriptions,
  MdLocalOffer,
  MdOutlineEventNote,
  MdOutlinePayments,
  MdTrackChanges,
  MdGroupAdd,
  MdList,
  MdVerified,
  MdOutlineNotifications,
  MdViewCarousel,
  MdOutlineRateReview,
} from 'react-icons/md';
import {
  FaInbox,
  FaUsers,
  FaUserFriends,
  FaFileInvoice,
  FaNewspaper,
  FaTv,
  FaUser,
  FaChalkboardTeacher,
  FaQuestion,
  FaBuilding
} from 'react-icons/fa';
import { TbPrompt } from "react-icons/tb";

import { GiTeacher, GiNightSleep } from 'react-icons/gi';
import { GrUserExpert } from 'react-icons/gr';
import { USER_SUB_ROLE } from './authorization';
import { PiFilmScriptBold, PiUserSquareFill, PiChartLine } from 'react-icons/pi';
import { LuClipboardCheck } from 'react-icons/lu';
import { FiTarget, FiActivity, FiSettings, FiBarChart2 } from 'react-icons/fi';
import { LiaBookSolid } from 'react-icons/lia';
// import { FiDroplet } from "react-icons/fi";
// import { TbGenderTransgender } from "react-icons/tb";
import { RiRepeatOneFill } from 'react-icons/ri';
import { GoGoal } from 'react-icons/go';
import { FiShield } from 'react-icons/fi';


const isDevelopmentEnvironment = process.env.NEXT_PUBLIC_APP_ENVRONMENT === 'development';

const GOALS_SUBMENU_ROUTES = [
  '/portal/customer/checkin/monthly_goal',
  '/portal/customer/checkin/journal',
  '/portal/customer/checkin/sleep_tracker',
  '/portal/customer/checkin/daily_insights',
  '/portal/customer/checkin/tracker',
  '/portal/customer/checkin/daily-tracker',
  '/portal/customer/checkin/cycle_insights',
];

const RELIEF_SUBMENU_ROUTES = [
  '/portal/admin/relief/faq',
  '/portal/admin/relief/quick-tools',
];

const SESSIONS_SUBMENU_ROUTES = [
  '/portal/admin/lms/session/video',
  '/portal/admin/lms/session/image',
  '/portal/admin/lms/session/audio',
];

const LMS_SUBMENU_ROUTES = [
  '/portal/admin/lms/program',
  '/portal/admin/lms/module',
  ...SESSIONS_SUBMENU_ROUTES,
  '/portal/admin/lms/quiz',
];

const ONBOARDING_SUBMENU_ROUTES = [
  '/portal/admin/onboarding/quiz',
  '/portal/admin/onboarding/quiz/pages',
];

const SUBSCRIPTION_SUBMENU_ROUTES = [
  '/portal/admin/subscription/plan',
  '/portal/admin/subscription/page',
];

const SETTINGS_SUBMENU_ROUTES = [
  '/portal/admin/lookup',
  '/portal/admin/lms/tag',
  '/portal/admin/lms/category',
];

const AFFILIATES_USERS_ROUTES = [
  '/portal/admin/affiliates/dashobaord',
  '/portal/admin/affiliates/users',
  '/portal/admin/affiliates/comission_type',
  '/portal/admin/affiliates/payout_list',
  '/portal/admin/affiliates/transactions'
];

const EXPERTS_ROUTES = [
  '/portal/admin/lms/expert',
  '/portal/admin/lms/expert/add',
  '/portal/admin/lms/expert/details',
  '/portal/admin/lms/expert/edit',
  '/portal/admin/lms/expert/dashboard',
  '/portal/admin/lms/expert/commission',
  '/portal/admin/lms/expert/home-coach',
  '/portal/admin/lms/expert/payment',
  '/portal/admin/lms/expert/guided-experiences'
];


const ADMIN = [
  {
    Icon: MdOutlineHome,
    label: 'Home',
    href: '/portal/admin/dashboard',
    isActive: pathname => pathname === '/portal/admin/dashboard',
    disabled: false,
  },
  {
    Icon: FaInbox,
    label: 'Inbox',
    href: '/portal/inbox',
    isActive: pathname => pathname.includes('/portal/inbox'),
    disabled: false,
  },
  {
    Icon: FiBarChart2,
    label: 'Outcomes',
    href: '/portal/admin/outcomes',
    isActive: pathname => pathname.includes('/portal/admin/outcomes'),
    disabled: false,
  },
  {
    Icon: FaUsers,
    label: 'Customers',
    href: '/portal/admin/entities/users',
    isActive: pathname => pathname.includes('/portal/admin/entities/users'),
    disabled: false,
  },
  {
    Icon: FaUserFriends,
    label: 'Staff Users',
    href: '/portal/admin/staff',
    isActive: pathname => pathname.includes('/portal/admin/staff'),
    disabled: false,
  },
  {
    Icon: FiShield,
    label: 'Permissions',
    href: '/portal/admin/permissions',
    isActive: pathname => pathname.includes('/portal/admin/permissions'),
    disabled: false,
  },
  {
    Icon: MdOutlineNotifications,
    label: 'Notifications',
    href: '/portal/admin/notifications',
    isActive: pathname => pathname.includes('/portal/admin/notifications'),
    disabled: false,
  },
  {
    Icon: GrUserExpert,
    label: 'Experts',
    href: '/portal/admin/lms/expert', // Default to experts list
    disabled: false,
    hasActiveSubMenu: pathname => EXPERTS_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Dashboard',
        href: '/portal/admin/lms/expert/dashboard',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert/dashboard'),
      },
      {
        label: 'Experts',
        href: '/portal/admin/lms/expert',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert') && !pathname.includes('/add') && !pathname.includes('/details') && !pathname.includes('/edit') && !pathname.includes('/commission') && !pathname.includes('/home-coach') && !pathname.includes('/payment') && !pathname.includes('/dashboard') && !pathname.includes('/guided-experiences'),
      },
      {
        label: 'Guided Experiences',
        href: '/portal/admin/lms/expert/guided-experiences',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert/guided-experiences'),
        disabled: false,
      },
      {
        label: 'Home Coach',
        href: '/portal/admin/lms/expert/home-coach',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert/home-coach'),
      },
      {
        label: 'Commission',
        href: '/portal/admin/lms/expert/commission',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert/commission'),
      },
      {
        label: 'Payments',
        href: '/portal/admin/lms/expert/payment',
        isActive: pathname => pathname.includes('/portal/admin/lms/expert/payment'),
      }
    ],
  },
  {
    Icon: FaTv,
    label: 'Affiliates',
    href: '/portal/admin/affiliates/dashboard', // Default to affiliates dashboard
    disabled: false,
    hasActiveSubMenu: pathname => AFFILIATES_USERS_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Dashboard',
        href: '/portal/admin/affiliates/dashboard',
        isActive: pathname => pathname.includes('/portal/admin/affiliates/dashboard'),
      },
      {
        label: 'Affiliates',
        href: '/portal/admin/affiliates/users',
        isActive: pathname => pathname.includes('/portal/admin/affiliates/users'),
      },
      {
        label: 'Commision Types',
        href: '/portal/admin/affiliates/commission_type',
        isActive: pathname => pathname.includes('/portal/admin/affiliates/commission_type'),
      },
      {
        label: 'Payout List',
        href: '/portal/admin/affiliates/payout_list',
        isActive: pathname => pathname.includes('/portal/admin/affiliates/payout_list'),
      },
      {
        label: 'Transactions',
        href: '/portal/admin/affiliates/transactions',
        isActive: pathname => pathname.includes('/portal/admin/affiliates/transactions'),
      },
    ],
  },
  {
    Icon: MdVerified,
    label: 'Certification Applications',
    href: '/portal/admin/certification/applications',
    isActive: pathname => pathname.includes('/portal/admin/certification/applications'),
    disabled: false,
  },
  {
    Icon: FaUserFriends,
    label: 'Groups',
    href: '/portal/admin/chat/group',
    isActive: pathname => pathname.includes('/portal/admin/chat/group'),
    disabled: false,
  },
  {
    Icon: TbPrompt,
    label: 'AI Chat Prompts',
    href: '/portal/admin/ai-prompts',
    isActive: pathname => pathname.includes('/portal/admin/ai-prompts'),
    disabled: false,
  },
  {
    Icon: FaFileInvoice,
    label: 'Onboarding',
    href: '/portal/admin/onboarding/quiz',
    disabled: false,
    hasActiveSubMenu: pathname => ONBOARDING_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Onboarding Quiz',
        href: '/portal/admin/onboarding/quiz',
        isActive: pathname =>
          pathname.includes('/portal/admin/onboarding/quiz') &&
          !pathname.includes('/portal/admin/onboarding/quiz/pages'),
      },
      {
        label: 'Quiz Pages',
        href: '/portal/admin/onboarding/quiz/pages',
        isActive: pathname => pathname.includes('/portal/admin/onboarding/quiz/pages'),
      },
    ],
  },
  {
    Icon: LiaBookSolid,
    label: 'LMS',
    href: '/portal/admin/lms/program',
    disabled: false,
    hasActiveSubMenu: pathname => LMS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Programs',
        href: '/portal/admin/lms/program',
        isActive: pathname => pathname.includes('/portal/admin/lms/program'),
      },
      {
        label: 'Modules',
        href: '/portal/admin/lms/module',
        isActive: pathname => pathname.includes('/portal/admin/lms/module'),
      },
      {
        label: 'Sessions',
        href: '/portal/admin/lms/session/video',
        hasActiveSubMenu: pathname => SESSIONS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
        sub_menu: [
          {
            label: 'Video Sessions',
            href: '/portal/admin/lms/session/video',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/video'),
          },
          {
            label: 'Guides / Lessons',
            href: '/portal/admin/lms/session/image',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/image'),
          },
          {
            label: 'Audio Sessions',
            href: '/portal/admin/lms/session/audio',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/audio'),
          },
        ],
      },
      {
        label: 'Quiz',
        href: '/portal/admin/lms/quiz',
        isActive: pathname => pathname.includes('/portal/admin/lms/quiz'),
      },
    ],
  },
  {
    Icon: MdSubscriptions,
    label: 'Subscription',
    href: '/portal/admin/subscription/plan',
    disabled: false,
    hasActiveSubMenu: pathname => SUBSCRIPTION_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Subscription Plans',
        href: '/portal/admin/subscription/plan',
        isActive: pathname => pathname.includes('/portal/admin/subscription/plan'),
      },
      {
        label: 'Subscription Pages',
        href: '/portal/admin/subscription/page',
        isActive: pathname => pathname.includes('/portal/admin/subscription/page'),
      },
    ],
  },
  {
    Icon: MdLocalOffer,
    label: 'Coupons',
    href: '/portal/admin/subscription/coupon',
    isActive: pathname => pathname.includes('/portal/admin/subscription/coupon'),
    disabled: false,
  },
  {
    Icon: GoGoal,
    label: 'Insights Goal',
    href: '/portal/admin/insights_goal',
    isActive: pathname => pathname.includes('/portal/admin/insights_goal'),
    disabled: false,
  },
  {
    Icon: MdTrackChanges,
    label: 'Tracker',
    href: '/portal/admin/tracker',
    isActive: pathname => pathname.includes('/portal/admin/tracker'),
    disabled: false,
  },
  {
    Icon: FaQuestion,
    label: 'Relief FAQs',
    href: '/portal/admin/relief/faq',
    isActive: pathname => pathname.includes('/portal/admin/relief/faq'),
    disabled: false,
  },
  {
    Icon: FaQuestion,
    label: 'FAQs',
    href: '/portal/admin/faq',
    isActive: pathname => pathname.includes('/portal/admin/faq'),
    disabled: false,
  },
  {
    Icon: MdViewCarousel,
    label: 'Home Cards',
    href: '/portal/admin/home-cards',
    isActive: pathname => pathname.includes('/portal/admin/home-cards'),
    disabled: false,
  },
  {
    Icon: FiSettings,
    label: 'Settings',
    href: '/portal/admin/lookup',
    disabled: false,
    hasActiveSubMenu: pathname => SETTINGS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Lookup',
        href: '/portal/admin/lookup',
        isActive: pathname => pathname.includes('/portal/admin/lookup'),
      },
      {
        label: 'Tags',
        href: '/portal/admin/lms/tag',
        isActive: pathname => pathname.includes('/portal/admin/lms/tag'),
      },
      {
        label: 'Categories',
        href: '/portal/admin/lms/category',
        isActive: pathname => pathname.includes('/portal/admin/lms/category'),
      },
    ],
  },
];

const CUSTOMER = [
  {
    Icon: FaBuilding,
    label: 'Dashboard',
    href: '/portal/business/dashboard',
    isActive: pathname => pathname.includes('/portal/business/dashboard'),
    permitted_sub_roles: [USER_SUB_ROLE.BUSINESS],
    isBusinessOwnerOnly: true,
    disabled: false,
  },
  {
    Icon: MdHome,
    label: 'Home',
    href: '/portal/customer/dashboard',
    isActive: pathname => pathname === '/portal/customer/dashboard',
    disabled: false,
  },
  {
    Icon: FaInbox,
    label: 'Circles',
    href: '/portal/inbox',
    isActive: pathname => pathname === '/portal/inbox',
    disabled: false,
  },
  // {
  //   Icon: FaUsers,
  //   label: 'Users',
  //   href: '/portal/customer/entities/users',
  //   isActive: pathname => pathname.includes('/portal/customer/entities/users'),
  //   permitted_sub_roles: [USER_SUB_ROLE.BUSINESS],
  //   disabled: false,
  // },
  {
    Icon: FaNewspaper,
    label: 'Programs',
    href: '/portal/customer/lms/program',
    isActive: pathname => pathname.includes('/portal/customer/lms/program'),
    disabled: false,
  },
  {
    Icon: MdVerified,
    label: 'Certifications',
    href: '/portal/customer/certification',
    isActive: pathname => pathname.includes('/portal/customer/certification'),
    disabled: false,
  },
  {
    Icon: GiTeacher,
    label: 'Guided Experiences',
    href: '/portal/customer/lms/group_coaching',
    isActive: pathname =>
      pathname.includes('/portal/customer/lms/group_coaching') ||
      pathname.includes('/portal/customer/group_coaching'),
    disabled: false,
  },
  // {
  //   Icon: FaChalkboardTeacher,
  //   label: 'Consultations',
  //   href: '/portal/customer/lms/consultation',
  //   isActive: pathname => pathname.includes('/portal/customer/lms/consultation'),
  //   disabled: false,
  // },
  {
    Icon: GrUserExpert,
    label: 'Coaches',
    href: '/portal/customer/lms/expert',
    isActive: pathname => pathname.includes('/portal/customer/lms/expert'),
    disabled: false,
  },
  {
    Icon: LuClipboardCheck,
    label: 'Habits',
    href: '/portal/customer/goal-tracking/goals', // Default to goals
    disabled: false,
    hasActiveSubMenu: pathname => GOALS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        Icon: FiTarget,
        label: 'Monthly Goal',
        href: '/portal/customer/checkin/monthly_goal',
        isActive: pathname => pathname.includes('/portal/customer/checkin/monthly_goal'),
      },
      {
        Icon: MdTrackChanges,
        label: 'Habits Tracker',
        href: '/portal/customer/checkin/sleep_tracker',
        isActive: pathname => pathname.includes('/portal/customer/checkin/sleep_tracker'),
      },
      {
        Icon: LiaBookSolid,
        label: 'Journal',
        href: '/portal/customer/checkin/journal',
        isActive: pathname => pathname.includes('/portal/customer/checkin/journal'),
      },
      {
        Icon: RiRepeatOneFill,
        label: 'Habit Insights',
        href: '/portal/customer/checkin/daily_insights',
        isActive: pathname => pathname.includes('/portal/customer/checkin/daily_insights'),
      },
    ],
  },
  {
    Icon: LuClipboardCheck,
    label: 'Cycles',
    href: '/portal/customer/goal-tracking/goals', // Default to goals
    disabled: false,
    hasActiveSubMenu: pathname => GOALS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        Icon: MdTrackChanges,
        label: 'Cycle Dates',
        href: '/portal/customer/checkin/tracker',
        isActive: pathname => pathname.includes('/portal/customer/checkin/tracker'),
      },
      {
        Icon: FiActivity,
        label: 'Symptoms Tracker',
        href: '/portal/customer/checkin/daily-tracker',
        isActive: pathname => pathname.includes('/portal/customer/checkin/daily-tracker'),
      },
      {
        Icon: PiChartLine,
        label: 'Cycle Insights',
        href: '/portal/customer/checkin/cycle_insights',
        isActive: pathname => pathname.includes('/portal/customer/checkin/cycle_insights'),
      },
    ]
  },
];

const STAFF = [
  {
    Icon: LiaBookSolid,
    label: 'LMS',
    href: '/portal/admin/lms/program',
    disabled: false,
    hasActiveSubMenu: pathname => LMS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
    sub_menu: [
      {
        label: 'Programs',
        href: '/portal/admin/lms/program',
        isActive: pathname => pathname.includes('/portal/admin/lms/program'),
      },
      {
        label: 'Modules',
        href: '/portal/admin/lms/module',
        isActive: pathname => pathname.includes('/portal/admin/lms/module'),
      },
      {
        label: 'Sessions',
        href: '/portal/admin/lms/session/video',
        hasActiveSubMenu: pathname => SESSIONS_SUBMENU_ROUTES.some(route => pathname.includes(route)),
        sub_menu: [
          {
            label: 'Video Sessions',
            href: '/portal/admin/lms/session/video',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/video'),
          },
          {
            label: 'Guides / Lessons',
            href: '/portal/admin/lms/session/image',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/image'),
          },
          {
            label: 'Audio Sessions',
            href: '/portal/admin/lms/session/audio',
            isActive: pathname => pathname.includes('/portal/admin/lms/session/audio'),
          },
        ],
      },
    ],
  },
];

// Approved QTEs get a focused menu: only these items, in the order the role's own menu defines
// them. Help & Support and Logout are footer actions rendered by the sidebar component, not menu
// items. Anything not listed here (including items added later) stays hidden for them. "Payments"
// is the Expert payment-setup page (QTEs are Experts).
const APPROVED_QTE_MENU_LABELS = new Set([
  'Dashboard',
  'Certification Programs',
  'Grading Queue',
  'My Circle',
  'Payments',
]);

// Approved institutions keep the focused Dashboard-only menu.
const APPROVED_INSTITUTION_MENU_LABELS = new Set(['Dashboard']);

const restrictMenuToLabels = (menuItems, allowedLabels) =>
  menuItems.filter(item => allowedLabels.has(item.label));

const getTeacherSidebarMenuItems = (
  is_profile_complete,
  has_event_or_consult,
  stripe_onboarded,
  isApprovedQTE,
  is_chat_group = false
) => {
  const circlesHref = is_chat_group
    ? '/portal/inbox'
    : '/portal/teacher/community/create';

  const menuItems = [
    {
      Icon: FiTarget,
      label: 'Dashboard',
      href: '/portal/teacher/dashboard',
      isActive: pathname => pathname.includes('/portal/teacher/dashboard'),
      disabled: false,
    },
    {
      Icon: FaUser,
      label: 'Profile',
      href: '/portal/teacher/profile?active_tab=about',
      isActive: (pathname, tab) =>
        `${pathname}?active_tab=${tab}`.includes('/portal/teacher/profile?active_tab=about') ||
        pathname.includes('/portal/teacher/editProfile'),
      disabled: false,
    },
    ...(isApprovedQTE
      ? [
          {
            Icon: MdVerified,
            label: 'Certification Programs',
            href: '/portal/teacher/certification/programs',
            isActive: pathname => pathname.includes('/portal/teacher/certification/programs'),
            disabled: false,
          },
          {
            Icon: MdOutlineRateReview,
            label: 'Grading Queue',
            href: '/portal/teacher/certification/grading',
            isActive: pathname => pathname.includes('/portal/teacher/certification/grading'),
            disabled: false,
          },
        ]
      : []),
    // {
    //   Icon: PiFilmScriptBold,
    //   label: 'Programs',
    //   href: '/portal/teacher/profile?active_tab=programs',
    //   isActive: (pathname, tab) =>
    //     `${pathname}?active_tab=${tab}`.includes('/portal/teacher/profile?active_tab=programs') ||
    //     pathname.includes('/portal/teacher/program'),
    //   disabled: false,
    // },
    {
      Icon: FaInbox,
      label: 'My Circle',
      href: circlesHref,
      isActive: pathname =>
        pathname === '/portal/inbox' ||
        pathname.includes('/portal/teacher/community'),
      disabled: !isDevelopmentEnvironment || !is_profile_complete,
    },
    {
      Icon: MdGroupAdd,
      label: 'Referrals',
      href: '/portal/teacher/referrals',
      isActive: pathname => pathname.includes('/portal/teacher/referrals'),
      disabled: !is_profile_complete,
    },
    {
      Icon: MdOutlineEventNote,
      label: 'Guided Experiences',
      href: '/portal/teacher/profile?active_tab=group_coaching',
      isActive: (pathname, tab) =>
        `${pathname}?active_tab=${tab}`.includes('/portal/teacher/profile?active_tab=group_coaching') ||
        pathname.includes('/portal/teacher/group_coaching'),
      disabled: !is_profile_complete,
    },
    // {
    //   Icon: PiFilmScriptBold,
    //   label: 'Programs',
    //   href: '/portal/teacher/profile?active_tab=programs',
    //   isActive: (pathname, tab) =>
    //     `${pathname}?active_tab=${tab}`.includes('/portal/teacher/profile?active_tab=programs') ||
    //     pathname.includes('/portal/teacher/program'),
    //   disabled: false,
    // },
    // {
    //   Icon: PiUserSquareFill,
    //   label: 'Consult',
    //   href: '/portal/teacher/profile?active_tab=consult',
    //   isActive: (pathname, tab) =>
    //     `${pathname}?active_tab=${tab}`.includes('/portal/teacher/profile?active_tab=consult') ||
    //     pathname.includes('/portal/teacher/consultation/'),
    //   disabled: !is_profile_complete,
    // },
    // {
    //   Icon: FaChalkboardTeacher,
    //   label: 'Personal Consultations',
    //   href: '/portal/teacher/consultation/list',
    //   isActive: pathname => pathname.includes('/portal/teacher/consultation/list'),
    //   disabled: false,
    // },
    {
      Icon: MdOutlinePayments,
      label: 'Payments',
      href: '/portal/teacher/payments',
      isActive: pathname => pathname.includes('/portal/teacher/payments'),
      disabled: !is_profile_complete || !stripe_onboarded,
    },
  ];

  // Regular Experts keep the full menu exactly as built above; only an approved QTE is narrowed.
  if (!isApprovedQTE) return menuItems;

  // Payments is where PayPal/Stripe onboarding happens, so for QTEs it can't wait on the very flag
  // (`stripe_onboarded`) that the page sets — only an incomplete profile disables it.
  return restrictMenuToLabels(menuItems, APPROVED_QTE_MENU_LABELS).map(item =>
    item.label === 'Payments' ? { ...item, disabled: !is_profile_complete } : item
  );
};

// Sidebar for a QTE-track Teacher who is not approved (approved QTEs keep the menu above). Never offers an
// Expert page: draft = the application wizard + Profile; suspended = the explanatory dashboard only;
// submitted / under_review / rejected = QTE dashboard + Profile. `view` is a QTE_VIEW from utils/qteTrack.js.
const getQteTrackSidebarMenuItems = view => {
  const dashboard = {
    Icon: FiTarget,
    label: 'Dashboard',
    href: '/portal/teacher/dashboard',
    isActive: pathname => pathname.includes('/portal/teacher/dashboard'),
    disabled: false,
  };
  if (view === 'suspended') return [dashboard];

  const profile = {
    Icon: FaUser,
    label: 'Profile',
    href: '/portal/teacher/profile?active_tab=about',
    isActive: pathname => pathname.includes('/portal/teacher/profile'),
    disabled: false,
  };
  if (view === 'locked') {
    return [
      {
        Icon: FiTarget,
        label: 'Complete Application',
        href: '/portal/teacher/editProfile',
        isActive: pathname => pathname.includes('/portal/teacher/editProfile'),
        disabled: false,
      },
      profile,
    ];
  }
  return [dashboard, profile];
};

const AFFILIATE = [
  {
    Icon: MdHome,
    label: 'Dashboard',
    href: '/portal/affiliate/dashboard',
    isActive: pathname => pathname === '/portal/affiliate/dashboard',
    disabled: false,
  },
  {
    Icon: MdGroupAdd,
    label: 'Referrals',
    href: '/portal/affiliate/referrals',
    isActive: pathname => pathname === '/portal/affiliate/referrals',
    disabled: false,
  },
  {
    Icon: MdOutlinePayments,
    label: 'Transactions',
    href: '/portal/affiliate/transactions',
    isActive: pathname => pathname === '/portal/affiliate/transactions',
    disabled: false,
  },
];

const INSTITUTION = [
  {
    Icon: MdHome,
    label: 'Dashboard',
    href: '/portal/institution/dashboard',
    isActive: pathname => pathname === '/portal/institution/dashboard',
    disabled: false,
  },
  {
    Icon: FaBuilding,
    label: 'My Application',
    href: '/portal/institution/application',
    isActive: pathname => pathname.includes('/portal/institution/application'),
    disabled: false,
  },
  {
    Icon: MdVerified,
    label: 'Certification Programs',
    href: '/portal/institution/programs',
    isActive: pathname => pathname.includes('/portal/institution/programs'),
    disabled: false,
  },
  {
    Icon: MdOutlineRateReview,
    label: 'Grading Queue',
    href: '/portal/institution/certification/grading',
    isActive: pathname => pathname.includes('/portal/institution/certification/grading'),
    disabled: false,
  },
];

const INSTITUTION_MY_CIRCLE = {
  Icon: FaInbox,
  label: 'My Circle',
  href: '/portal/inbox',
  isActive: pathname => pathname === '/portal/inbox',
  disabled: !isDevelopmentEnvironment,
};

// Until the institution's application is approved, "My Application" is the only way back to that
// page, so the full INSTITUTION menu stays as it is; approval narrows it to the creator menu.
const getInstitutionSidebarMenuItems = isApprovedInstitution =>
  isApprovedInstitution
    ? restrictMenuToLabels([...INSTITUTION, INSTITUTION_MY_CIRCLE], APPROVED_INSTITUTION_MENU_LABELS)
    : INSTITUTION;

const SIDEBAR = {
  ADMIN,
  STAFF,
  CUSTOMER,
  getTeacherSidebarMenuItems,
  getQteTrackSidebarMenuItems,
  AFFILIATE,
  INSTITUTION,
  getInstitutionSidebarMenuItems,
};

export default SIDEBAR;
