/** The about page. */
export const about = {
  /** Shown beside the bio on the about page. Set to null to leave it out. */
  portrait: 'yellow-tower' as string | null,
  bio: [
    'Unframed is the portfolio of an architecture photographer working between Lisbon and wherever the next building is. One subject at a time, usually from across the street, with as much sky as the frame will hold.',
    'Commissions come from architects, hotels and magazines. Prints are made to order in small editions.',
  ],
  /** Short lists under the bio. Any number of groups, any number of lines. */
  lists: [
    {
      title: 'Selected clients',
      items: ['Calder Hotels', 'Norrow Studio', 'Ashby Press', 'Field Notes Quarterly'],
    },
    {
      title: 'Exhibitions',
      items: ['Plain Sky, Lisbon, 2025', 'Facades, Porto, 2024', 'Group show, Antwerp, 2023'],
    },
  ],
};
