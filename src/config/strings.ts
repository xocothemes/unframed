/**
 * Every label the theme itself prints or announces. Translate this file and
 * the site follows. Page copy lives in `about.ts` and `contact.ts`.
 */
export const strings = {
  skipToContent: 'Skip to content',

  nav: {
    main: 'Main',
    home: (siteName: string) => `${siteName} home`,
    photographs: 'Photographs',
    menu: 'Menu',
    open: 'Open menu',
    close: 'Close menu',
    toLight: 'Light',
    toDark: 'Dark',
  },

  grid: {
    label: 'Photographs',
    size: {
      label: 'Photograph size',
      value: (count: number) => `${count} ${count === 1 ? 'column' : 'columns'}`,
    },
    empty: 'No photographs yet. Add some to src/content/photos.yaml.',
  },

  lightbox: {
    viewer: 'Photograph viewer',
    close: 'Close',
    previous: 'Previous',
    next: 'Next',
  },

  forms: {
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    unset: 'Set a form endpoint in src/config/contact.ts to receive messages. Until then, use the email above.',
  },

  about: {
    title: 'About',
    contact: 'Contact',
    message: 'Send a message',
  },

  contact: {
    title: 'Contact',
    email: 'Email',
    based: 'Based in',
    elsewhere: 'Elsewhere',
  },

  footer: {
    rights: 'All rights reserved.',
    privacy: 'Privacy',
  },

  notFound: {
    title: 'Page not found',
    description: 'The page you asked for could not be found.',
    message: 'Nothing here.',
    back: 'Back to the photographs',
  },
};
