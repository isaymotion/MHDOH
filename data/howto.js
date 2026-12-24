/* How to Use: this app's own guide topics and tour steps. The offline topic comes from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>.
   Tours only point. None may start a quiz, mark a card, tick a box, import, export or reset. */
window.HOWTO_STRINGS = {
  offerLater: 'You can find it later under How to Use, at the bottom of every page.',
  finText: 'To see it again, or to look up one feature, tap How to Use at the bottom of any page.'
};
window.HOWTO = {
  app: 'MH Policy Trainer',
  prefix: 'mhpt.',
  shared: ['offline'],
  quick: ['learn', 'explore', 'test', 'tools', 'display', 'backup'],
  topics: [   // shared: true lists a topic under The basics
    {
      id: 'learn', title: 'Learn the three documents', summary: 'Short lessons, or a path for your role',
      body: [
        'Tap **Learn** for short lessons on the Mental Health Act (RA 11036), AO 2016-0039 and AO 2025-0028. Every lesson lists its sources.',
        'At the end of a lesson, tap **Mark as done** to keep track, or **Quiz me on this** to test yourself right away.',
        'Not sure where to begin? **Paths** suggests an order for your role.'
      ],
      tour: [
        { quick: true, home: true, target: 'main a[href="#/learn"]', title: 'Start with a lesson', text: 'Short lessons on the Mental Health Act and the two DOH orders, each with its sources.' },
        { at: '#/paths', target: 'main .card.link', title: 'A path for your role', text: 'Pick the role closest to yours to see what to study, and in what order.' }
      ]
    },
    {
      id: 'explore', title: 'Look up a section', summary: 'Search by word, document, topic or agency',
      body: [
        { steps: ['Tap **Explorer**.', 'Type a word such as restraint, or choose a document, topic or agency.', 'Tap a section to read its summary.'] },
        'Under a lesson or a quiz answer, tap a source to open that section.',
        { note: 'Summaries are paraphrases. Check the official text before relying on a detail.' }
      ],
      tour: [
        { quick: true, at: '#/explore', target: '#q', title: 'Look up a section', text: 'Type a word to search every summarized provision. Always check the official text for exact wording.' },
        { at: '#/explore', target: '#ftopic', title: 'Narrow it down', text: 'You can also list the sections for one document, one topic or one agency.' }
      ]
    },
    {
      id: 'test', title: 'Test yourself', summary: 'Quiz, flashcards and scenarios',
      body: [
        { list: ['**Quiz**: choose a document or topic and how many questions. Each one has an explanation and a source.', '**Flashcards**: cards you know come back later, and cards you miss come back sooner.', '**Scenarios**: practice cases where you decide what to do and get feedback.'] },
        'Once you have missed some questions, the quiz menu also offers **My weak spots**.',
        '**Progress** shows your accuracy by topic and your recent quizzes.'
      ],
      tour: [
        { quick: true, at: '#/quiz', target: '#scope', title: 'Take a quiz', text: 'Choose everything, one document or one topic. Each answer comes with an explanation and a source.' },
        { quick: true, at: '#/flash', target: 'main button[data-deck="all"]', title: 'Review with flashcards', text: 'Cards you miss come back sooner, and cards you know come back later.' },
        { at: '#/scenarios', target: 'main h1', title: 'Practise decisions', text: 'Read a realistic case, choose what to do, and see the feedback and source.' }
      ]
    },
    {
      id: 'tools', title: 'Use the planning tools', summary: 'Checklist, action plan and comparison',
      body: [
        { list: ['**LGU readiness checklist**: tick what your city or municipality already has.', '**Action plan builder**: draft a plan along the Annex D outline, then copy, download or print it.', '**Compare the documents**: see the Act and both orders side by side.'] },
        'What you tick and type is saved in this browser only.',
        { note: 'The action plan is a study aid, not an official document.' }
      ],
      tour: [
        { quick: true, at: '#/tools', target: 'main a[href="#/tools/checklist"]', title: 'Tools for planning', text: 'A readiness checklist for your LGU. There is also an action plan builder and a side-by-side comparison.' }
      ]
    },
    {
      id: 'display', shared: true, title: 'Text size and dark mode', summary: 'Make it comfortable to read',
      body: ['Tap **Aa** at the top right to choose a text size and **Light** or **Dark**.', 'Your choice is remembered on this device.'],
      tour: [
        { quick: true, home: true, target: '#btn-theme', title: 'Make it easy to read', text: 'Change the text size or switch to dark mode here.' }
      ]
    },
    {
      id: 'backup', shared: true, title: 'Back up and move to a new phone', summary: 'Your progress stays on this device',
      body: [
        'Your progress, checklist and action plan are saved **only in this browser, on this device**. Clearing your browser data or deleting the app icon can erase them.',
        { steps: ['Tap **Progress** and scroll to **Your data**.', 'Tap **Export progress** and keep the file somewhere safe.', 'On the new phone, open the same page, tap **Import** and choose that file.'] },
        { note: 'Importing replaces the progress on that device, and there is no undo.' }
      ],
      tour: [
        { quick: true, at: '#/progress', target: '#exp', title: 'Keep a backup', text: 'Your progress is saved only on this device. Export it before you change phones or delete the app icon.' }
      ]
    },
    {
      id: 'install', shared: true, title: 'Install it on your phone or laptop', summary: 'Open it like any other app',
      body: [
        { h: 'iPhone and iPad' }, { steps: ['Open the app’s link in **Safari**.', 'Tap the **Share** button (the square with an arrow).', 'Scroll down and tap **Add to Home Screen**, then **Add**.'] },
        { h: 'Android' }, { steps: ['Open the link in **Chrome**.', 'Tap **⋮** at the top right.', 'Tap **Install app** or **Add to Home screen**.'] },
        { h: 'Laptop (Chrome or Edge)' }, { steps: ['Open the link.', 'Click the install icon at the right end of the address bar, then **Install**.'] },
        { note: 'On iPhone and iPad, the Home Screen app and Safari keep separate data. Install first, then always open it from the icon. If you already have progress in Safari, export it there and import it in the installed app.' }
      ]
    },
    {
      id: 'updates', shared: true, title: 'Updates and problems', summary: 'Get the latest version or report an error',
      body: ['The app updates itself when you have internet. If something looks old or odd, close it fully and open it again, twice if needed.', 'Found a mistake? Email **isaymotion@gmail.com** with a screenshot and a short description.']
    }
  ]
};
