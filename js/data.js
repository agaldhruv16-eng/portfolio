/* Portfolio content. To add a project, copy an entry and change the fields.
   Videoshoots: category 'music' (Music Videos), 'ads', 'corporate' or 'content' (Content Creation).
   Photoshoots: category 'couples', 'artists', 'proposals' or 'products'.
   stats: numbers shown on the card and when it opens, like [['1M', 'views'], ['111K', 'likes']]. Instagram and YouTube numbers read December 2026.
   open: true shows a photoshoot expanded when the page loads (video cards always start closed).
   video/poster/stills/photos are files in assets/. link is optional (Instagram, YouTube…). */
window.PORTFOLIO = {
  /* Showreel after the hero. The section stays hidden until 'film' has a file.
     film: the full reel with sound. loop: a short silent version. poster: a still. */
  reel: { film: '', loop: '', poster: '', text: 'Ads, music videos and reels, in under a minute.' },

  /* Client quotes next to "10M+". Hidden until there is at least one. Real quotes only, with the client's okay.
     Copy this line into the list for each client (photo is a file in assets/, or '' to show their initial):
     { quote: 'What they said.', name: 'Their name', role: 'Role, brand', photo: '' }, */
  testimonials: [
    { quote: 'I’ve had the opportunity to work with Dhruv across multiple projects and shoots, and it’s been an absolute pleasure. He’s someone you can always count on, incredibly reliable, and genuinely fun to work with. What I particularly appreciate is his ability to bring fresh, creative ideas to the table that add value to the entire production process. His understanding of cinematography and production, combined with his creative approach, makes the process of bringing ideas to life so much smoother and more enjoyable. Would highly recommend working with him!', name: 'Anamol Singh', role: 'Co-founder & CEO, Effectus Media', photo: '' },
    { quote: 'We wanted a film that showed what Deccan AI is actually like to work at, without it feeling like a corporate video. Dhruv understood that straight away. He brings a fun, creative energy to set, and his enthusiasm rubs off on everyone. Even the camera-shy people on our team relaxed around him, and the final film feels like us. We’d happily work with him again.', name: 'Kashish Khandelwal', role: 'Ex-Deccan AI Marketing Executive', photo: '' },
    { quote: 'I’ve been working with Dhruv since last few years and it has always been a great experience. He’s always very active and directs and suggests really well. I’d highly recommend to book him for all your shoots.', name: 'Twinkal', role: 'Founder, Mirabilia Design Studio', photo: '' },
    { quote: 'Dhruv doesn’t just shoot what’s on the brief. His inputs on the idea and the edit made our final video better.', name: 'Pal', role: 'Founder, Talked Media', photo: '' },
  ],

  /* Project pages. home: true also shows the project as a card on the home page.
     Empty lines (idea, gear, numbers…) are simply left out of the page. */
  /* Every page of the live site: its address, the title Google and the browser tab show, and the description under it in Google.
     A new project page also needs a line here ('project-' + its id). Then run "website tools/build.js". */
  pages: {
    home: { path: '', title: 'Dhruv Agal | Videographer, Ads, Creative & End to End Production', description: 'Dhruv Agal is a cinematographer and videographer in Mumbai. Ad films, music videos, corporate films and reels across India, from the first idea to the final cut.' },
    videoshoots: { path: 'videoshoots/', title: 'Videoshoots: Ad Films, Music Videos & Reels | Dhruv Agal', description: 'Ad films, music videos, corporate films, short films and reels by Dhruv Agal, a cinematographer in Mumbai. Lotto, Nu Republic, Deccan AI and more.' },
    photoshoots: { path: 'photoshoots/', title: 'Photoshoots: Portraits & Proposals | Dhruv Agal', description: 'Artist portraits and proposal photoshoots by Dhruv Agal, a photographer and cinematographer in Mumbai.' },
    about: { path: 'about-me/', title: 'About Dhruv Agal | Cinematographer & Videographer in Mumbai', description: 'Dhruv Agal is a cinematographer and creative producer in Mumbai who takes films from the first idea to the final cut in Premiere Pro.' },
    contact: { path: 'contact/', title: 'Contact Dhruv Agal | Videographer in Mumbai', description: 'Planning an ad film, music video, corporate film or photoshoot in Mumbai or anywhere in India? Reach Dhruv Agal on WhatsApp, phone or email.' },
    'service-ad-films': { path: 'ad-films/', title: 'Ad Film Maker in Mumbai | Dhruv Agal', description: 'Ad films and brand videos by Dhruv Agal in Mumbai, for brands and agencies across India. See work for Lotto, Nu Republic, Sweet Karam Coffee and The Func Lab.' },
    'service-music-videos': { path: 'music-videos/', title: 'Music Video Maker in Mumbai | Dhruv Agal', description: 'Music videos by Dhruv Agal in Mumbai: idea, camera and edit. See Bure Din, a concept video with 550K+ views, and get in touch for your next song.' },
    'service-corporate-films': { path: 'corporate-films/', title: 'Corporate & Culture Films in Mumbai | Dhruv Agal', description: 'Corporate and company culture films by Dhruv Agal in Mumbai. See Life at Deccan AI, directed and shot with Effectus Media.' },
    'project-bure': { path: 'work/bure-din/', title: 'Bure Din, Music Video | Dhruv Agal', description: 'Bure Din, a concept music video for the song by Seedhe Maut. Idea, camera and edit by Dhruv Agal. Shot on Sony a6700, 550K+ views.' },
    'project-lotto': { path: 'work/lotto-shoes/', title: 'Lotto Shoes, Ad Film | Dhruv Agal', description: 'An ad film for Lotto shoes, shot on GoPro. Idea and edit by Dhruv Agal, Mumbai.' },
    'project-funclab': { path: 'work/the-func-lab/', title: 'The Func Lab, Brand Videos | Dhruv Agal', description: 'Brand videos for The Func Lab, directed, shot and edited by Dhruv Agal, from the brief to the finished video.' },
    'project-nurepublic': { path: 'work/nu-republic/', title: 'Nu Republic Headphones, Ad Film | Dhruv Agal', description: 'An ad film for Nu Republic headphones that recreates the famous Thalapathy entry scene. Idea and edit by Dhruv Agal. Shot on Sony a6700.' },
    'project-deccan': { path: 'work/life-at-deccan-ai/', title: 'Life at Deccan AI, Culture Film | Dhruv Agal', description: 'An informal film about the culture at Deccan AI, directed and shot by Dhruv Agal in collaboration with Effectus Media.' }
  },

  /* Pages for the work clients search for. work: ids of projects or videos. quote: the name of a testimonial above. ask: the WhatsApp message. */
  services: [
    { id: 'ad-films', title: 'ad films', text: 'I’m Dhruv, a cinematographer and videographer in Mumbai. I make ad films and brand videos for brands and agencies, and I travel anywhere in India for a shoot.', work: ['lotto', 'nurepublic', 'funclab', 'sweetkaram', 'nurepublic2'],
      facts: [['What I can take on', 'The idea and concept, the shoot, or the full project from brief to final video'], ['Brands so far', 'Lotto, Nu Republic, Sweet Karam Coffee and The Func Lab'], ['Where', 'Mumbai, and anywhere in India']], quote: 'Pal', ask: 'Hi Dhruv, I saw your website and I need an ad film.' },
    { id: 'music-videos', title: 'music videos', text: 'I’m Dhruv, a cinematographer in Mumbai. I make music videos from the idea to the final edit. Bure Din, my concept video for the song by Seedhe Maut, has crossed 550K views.', work: ['bure'],
      facts: [['What I can take on', 'The idea and concept, the shoot, or the full video from the idea to the final edit'], ['Shot on', 'Sony a6700 for Bure Din'], ['Where', 'Mumbai, and anywhere in India']], quote: '', ask: 'Hi Dhruv, I saw your website and I need a music video.' },
    { id: 'corporate-films', title: 'corporate films', text: 'I’m Dhruv, a cinematographer and videographer in Mumbai. I make corporate and culture films that show what a company is really like to work at.', work: ['deccan'],
      facts: [['What I can take on', 'The idea and concept, the shoot, or the full project from brief to final video'], ['Made for', 'Deccan AI, in collaboration with Effectus Media'], ['Where', 'Mumbai, and anywhere in India']], quote: 'Kashish Khandelwal', ask: 'Hi Dhruv, I saw your website and I need a corporate film.' }
  ],

  stories: [
    {
      id: 'deccan', title: 'Life at Deccan AI', type: 'culture film',
      role: 'Director and DOP', gear: '', madeFor: 'Deccan AI', idea: 'An informal video about the culture at Deccan AI.', note: 'In collaboration with Effectus Media.',
      film: 'assets/film-deccan.mp4', loop: 'assets/deccan.mp4', poster: 'assets/deccan-1.jpg',
      stills: ['assets/deccan-2.jpg', 'assets/deccan-3.jpg', 'assets/deccan-4.jpg', 'assets/deccan-5.jpg'], link: ''
    },
    {
      id: 'bure', home: true, title: 'Bure Din', type: 'music video', tag: 'music video', line: 'idea, camera, edit', result: '550K+ views · 50K+ likes',
      numbers: [['550K+', 'views'], ['50K+', 'likes']],
      role: 'Idea, camera, edit', gear: 'Sony a6700', madeFor: '', idea: '', note: 'A concept video for the song by Seedhe Maut.',
      card: 'assets/card-bure', wide: 'assets/wide-bure.mp4', film: 'assets/film-bure.mp4', loop: 'assets/bure.mp4', poster: 'assets/bure-1.jpg',
      stills: ['assets/bure-2.jpg', 'assets/bure-3.jpg', 'assets/bure-4.jpg', 'assets/bure-5.jpg'], link: 'https://www.instagram.com/p/DNvc12uxHs6/'
    },
    {
      id: 'lotto', home: true, title: 'Lotto Shoes', type: 'ad film', tag: 'collab video', line: 'idea, edit', result: 'Shot on GoPro',
      role: 'Idea, edit', gear: 'GoPro', madeFor: 'Lotto', idea: '',
      card: 'assets/card-lotto', wide: 'assets/wide-lotto.mp4', film: 'assets/film-lotto.mp4', loop: 'assets/lotto.mp4', poster: 'assets/lotto-1.jpg',
      stills: ['assets/lotto-2.jpg', 'assets/lotto-3.jpg', 'assets/lotto-4.jpg', 'assets/lotto-5.jpg'], link: 'https://www.instagram.com/p/DQMTozJDa6w/'
    },
    {
      id: 'funclab', home: true, tall: true, title: 'The Func Lab', type: 'brand videos', tag: 'ad campaign', line: 'direction, camera, edit', result: '@thefunclab',
      role: 'Director and DOP', gear: '', madeFor: 'The Func Lab', idea: '', note: 'I took the video from a brief to finished video, ensuring what the client needed was achieved.',
      card: 'assets/card-funclab', film: '', loop: 'assets/card-funclab.mp4', poster: 'assets/card-funclab.jpg',
      stills: ['assets/funclab-1.jpg', 'assets/funclab-2.jpg', 'assets/funclab-3.jpg', 'assets/funclab-4.jpg'], link: 'https://www.instagram.com/thefunclab/',
      allVideos: 'https://www.instagram.com/thefunclab/reels/' // adds the "all their videos" section with a button
    },
    {
      id: 'nurepublic', title: 'Nu Republic', type: 'ad film',
      role: 'Idea, edit', gear: 'Sony a6700', madeFor: 'Nu Republic headphones', idea: 'A recreation of the famous Thalapathy entry scene.',
      film: 'assets/film-nurepublic.mp4', loop: 'assets/nurepublic.mp4', poster: 'assets/nurepublic-1.jpg',
      stills: ['assets/nurepublic-2.jpg', 'assets/nurepublic-3.jpg', 'assets/nurepublic-4.jpg', 'assets/nurepublic-5.jpg'], link: 'https://www.instagram.com/p/DUVtlOQDSJQ/'
    }
  ],

  videos: [
    {
      id: 'bure', category: 'music', open: true,
      type: 'music video', title: 'Bure Din', client: 'concept video, song by Seedhe Maut',
      stat: '<b data-count="550">0</b>K+ views · <b data-count="50">0</b>K+ likes',
      note: 'Ideated, shot and edited by me. Shot on Sony a6700.',
      link: 'https://www.instagram.com/p/DNvc12uxHs6/', stats: [['550K+', 'views'], ['53K', 'likes'], ['87', 'comments']],
      video: 'assets/bure.mp4', poster: 'assets/bure-1.jpg',
      stills: ['assets/bure-2.jpg', 'assets/bure-3.jpg', 'assets/bure-4.jpg', 'assets/bure-5.jpg']
    },
    {
      id: 'lotto', category: 'ads', open: true,
      type: 'ad film', title: 'Lotto Shoes', client: 'Lotto', stat: 'shot on GoPro',
      note: 'Ideated and edited by me. Shot on GoPro.',
      link: 'https://www.instagram.com/p/DQMTozJDa6w/', stats: [['8.3K', 'views'], ['283', 'likes'], ['60', 'comments']],
      video: 'assets/lotto.mp4', poster: 'assets/lotto-1.jpg',
      stills: ['assets/lotto-2.jpg', 'assets/lotto-3.jpg', 'assets/lotto-4.jpg', 'assets/lotto-5.jpg']
    },
    {
      id: 'nurepublic', category: 'ads', open: true,
      type: 'ad film', title: 'Nu Republic', client: 'Nu Republic headphones', stat: 'sony a6700',
      note: 'A recreation of the famous Thalapathy entry scene. Ideated and edited by me. Shot on Sony a6700.',
      link: 'https://www.instagram.com/p/DUVtlOQDSJQ/', stats: [['3.8K', 'views'], ['201', 'likes'], ['21', 'comments']],
      video: 'assets/nurepublic.mp4', poster: 'assets/nurepublic-1.jpg',
      stills: ['assets/nurepublic-2.jpg', 'assets/nurepublic-3.jpg', 'assets/nurepublic-4.jpg', 'assets/nurepublic-5.jpg']
    },
    { id: 'nurepublic2', category: 'ads', type: 'ad film', title: 'Nu Republic Ad 2', link: 'https://www.instagram.com/reel/DSEz63RjVy7/', stats: [['4.3K', 'views'], ['193', 'likes'], ['27', 'comments']], client: 'Nu Republic headphones', video: 'assets/ad-headphones.mp4', poster: 'assets/ad-headphones.jpg' },
    { id: 'sweetkaram', category: 'ads', type: 'ad film', title: 'Sweet Karam Coffee Ad', link: 'https://www.instagram.com/reel/DPqcp90DW-p/', stats: [['20.5K', 'views'], ['259', 'likes'], ['39', 'comments']], client: 'Sweet Karam Coffee', video: 'assets/ad-sweetkaram.mp4', poster: 'assets/ad-sweetkaram.jpg' },
    {
      id: 'deccan', category: 'corporate', open: true,
      type: 'culture film', title: 'Life at Deccan AI', client: 'Deccan AI', stat: 'director and DOP',
      note: 'An informal video about the culture at Deccan AI.',
      collab: { name: 'Effectus Media', link: 'https://www.effectusmedia.in' }, // shows "In collaboration with ..."
      home: { place: 5, card: 'assets/card-deccan', wide: 'assets/wide-deccan.mp4', line: 'director and DOP', result: 'with Effectus Media' }, // home: also a card on the home page
      film: 'assets/film-deccan.mp4', video: 'assets/deccan.mp4', poster: 'assets/deccan-1.jpg', // film: the full video with sound
      stills: ['assets/deccan-2.jpg', 'assets/deccan-3.jpg', 'assets/deccan-4.jpg', 'assets/deccan-5.jpg']
    },
    { id: 'munnar', category: 'content', type: 'travel reel', title: 'Munnar Travel Reel', link: 'https://www.instagram.com/reel/DVDUSjrDReX/', stats: [['1.4K', 'views'], ['63', 'likes'], ['5', 'comments']], video: 'assets/cc-munnar.mp4', poster: 'assets/cc-munnar.jpg' },
    { id: 'munnar2', category: 'content', type: 'travel reel', title: 'Munnar Travel Reel 2', link: 'https://www.instagram.com/reel/DVNGGTICHsa/', stats: [['1.8K', 'views'], ['111', 'likes'], ['7', 'comments']], video: 'assets/cc-munnar2.mp4', poster: 'assets/cc-munnar2.jpg' },
    { id: 'ganapati', category: 'content', type: 'reel', title: 'Ganapati Reel', link: 'https://www.instagram.com/alt.druv/', video: 'assets/cc-ganapati.mp4', poster: 'assets/cc-ganapati.jpg' },
    { id: 'visarjan', category: 'content', type: 'reel', title: 'Visarjan Reel', link: 'https://www.instagram.com/alt.druv/', video: 'assets/cc-visarjan.mp4', poster: 'assets/cc-visarjan.jpg' },
    { id: 'visarjan2', category: 'content', type: 'reel', title: 'Visarjan Reel 2', link: 'https://www.instagram.com/reel/DOTaoT1iLYf/', stats: [['8.1K', 'views'], ['505', 'likes'], ['14', 'comments']], video: 'assets/cc-visarjan2.mp4', poster: 'assets/cc-visarjan2.jpg' },
    { id: 'nolan', category: 'content', type: 'reel', title: 'Nolan Making Maggi', link: 'https://www.instagram.com/reel/DOkic3yiKVW/', stats: [['1M', 'views'], ['111K', 'likes'], ['916', 'comments']], video: 'assets/cc-nolan.mp4', poster: 'assets/cc-nolan.jpg' },
    { id: 'whoami', category: 'content', type: 'reel', title: 'Who Am I', link: 'https://www.instagram.com/p/DNnil95Tgb_/', stats: [['1,879', 'likes'], ['50', 'comments']], video: 'assets/cc-whoami.mp4', poster: 'assets/cc-whoami.jpg', home: { place: 4, card: 'assets/card-whoami', wide: 'assets/wide-whoami.mp4', line: '', result: '1,879 likes' } },
    { id: 'dontdoit', category: 'content', type: 'reel', title: 'Don’t Do It', link: 'https://www.instagram.com/reel/DOcnqKxiOMx/', stats: [['6.9K', 'views'], ['199', 'likes'], ['22', 'comments']], video: 'assets/cc-dontdoit.mp4', poster: 'assets/cc-dontdoit.jpg' },
    { id: 'headshake', category: 'content', type: 'reel', title: 'The Head Shake Effect', link: 'https://www.instagram.com/reel/DOvPKXnE6fX/', stats: [['89.6K', 'views'], ['3,114', 'likes'], ['29', 'comments']], video: 'assets/cc-headshake.mp4', poster: 'assets/cc-headshake.jpg' },
    { id: 'cantsleep', category: 'content', type: 'reel', title: 'Can’t Sleep', link: 'https://www.instagram.com/reel/DQ8bJpUiAUy/', stats: [['6K', 'views'], ['252', 'likes'], ['11', 'comments']], video: 'assets/cc-cantsleep.mp4', poster: 'assets/cc-cantsleep.jpg' },
    { id: 'tryagain', category: 'content', type: 'reel', title: 'Try Again', link: 'https://www.instagram.com/alt.druv/', video: 'assets/cc-tryagain.mp4', poster: 'assets/cc-tryagain.jpg' }
  ],
  /* Brands: pages you shot for. story: the project page to link to. tall: the pictures are upright. */
  brands: [
    {
      id: 'thefunclab', category: 'brands', type: 'brand page', title: 'The Func Lab', client: '@thefunclab', story: 'funclab', tall: true,
      note: 'I directed, shot and edited the videos on their page.',
      video: 'assets/card-funclab.mp4', poster: 'assets/funclab-2.jpg', stills: ['assets/card-funclab.jpg', 'assets/funclab-1.jpg', 'assets/funclab-3.jpg', 'assets/funclab-4.jpg'],
      link: 'https://www.instagram.com/thefunclab/'
    }
  ],
  /* Creators tab: people you shoot for. Each video opens on YouTube or Instagram. Leave stats out to show no numbers. small: the picture file is small, so it opens at a smaller size.
     stats: put the number in the first quotes, like ['71K', 'views']; an empty one shows a dash. */
  people: [
    {
      id: 'radhikaseth', category: 'personal', open: true, type: 'creator', title: 'Radhika Seth', client: '@RadhikaSethh', stat: '<b>175K+</b> views',
      role: 'Director and DOP', channel: 'https://www.youtube.com/@RadhikaSethh/videos', button: 'open her channel',
      videos: [
        { title: 'Cooking with friends EP01: Vedant Lamba', link: 'https://youtu.be/1czCJ4qXkY4', poster: 'assets/radhika-cooking.jpg', stats: [['72K', 'views'], ['615', 'likes'], ['38', 'comments']] },
        { title: 'Cooking with friends EP02: Vanshal D’Souza', link: 'https://youtu.be/GIwG0DGJPws', poster: 'assets/radhika-cooking2.jpg', stats: [['21K', 'views'], ['142', 'likes'], ['10', 'comments']] },
        { title: 'Rad and Barfee’s Christmas Wonderland, home tour', link: 'https://youtu.be/oEWew6QluTU', poster: 'assets/radhika-christmas.jpg', stats: [['47K', 'views'], ['411', 'likes'], ['19', 'comments']] },
        { title: 'Reddit has some thoughts about me…', link: 'https://youtu.be/rsQYN3eJVeY', poster: 'assets/radhika-reddit.jpg', stats: [['33K', 'views'], ['435', 'likes'], ['37', 'comments']] }
      ]
    },
    {
      id: 'shoumikshetty', category: 'personal', open: true, type: 'creator', title: 'Shoumik Shetty', client: '@shoumikshetty', stat: '<b>730K+</b> views',
      role: 'Director and DOP', channel: 'https://www.instagram.com/shoumikshetty/', button: 'open his page',
      videos: [
        { title: 'vivo Watch GT2 launch', link: 'https://www.instagram.com/reel/DgfQ_7its9V/', stats: [['406K', 'views'], ['125', 'likes'], ['2', 'comments']], poster: 'assets/shoumik-vivo.jpg', small: true },
        { title: 'Urban Jungle backpack', link: 'https://www.instagram.com/reel/Dge-kJ_NTNs/', stats: [['181K', 'views'], ['78', 'likes']], poster: 'assets/shoumik-urbanjungle.jpg', small: true },
        { title: 'John Jacobs x Shantnu Nikhil eyewear', link: 'https://www.instagram.com/reel/DgpvyzjIGNc/', stats: [['153K', 'views'], ['142', 'likes'], ['15', 'comments']], poster: 'assets/shoumik-johnjacobs.jpg', small: true }
      ]
    },
    /* Short films tab: same layout. kind is what the cards are called, plot is the story line shown when a film is opened. */
    {
      id: 'oneby2', category: 'films', open: true, type: 'film group', kind: 'short film', title: 'Oneby2 Films', stat: '<b>9K+</b> views',
      role: 'Film group I co-founded', channel: 'https://www.youtube.com/@Oneby2Productions', button: 'open the channel',
      videos: [
        { title: 'The 7th Date', plot: 'Rahul is having a tough time finding the love of his life, but his best friend Anjali is determined to find him the one.', note: 'Actor, director and editor.', link: 'https://youtu.be/HQxWuS1gMIc', poster: 'assets/film-7thdate.jpg', stats: [['7K', 'views'], ['99', 'likes'], ['25', 'comments']] },
        { title: 'The Family Recipe', plot: 'How far would you go to impress your date?', note: 'Co-director and editor. Life in a Minute winner, Mood Indigo 2024.', link: 'https://youtu.be/Qd0da_kFI_w', poster: 'assets/film-familyrecipe.jpg', stats: [['1.4K', 'views'], ['26', 'likes'], ['4', 'comments']] },
        { title: 'Tasveer', plot: 'Arjun wants to become the best photographer in the world, but little does he know, this dream will take him on a journey never seen before.', note: 'Actor, director and editor.', link: 'https://youtu.be/-cefMc68y84', poster: 'assets/film-tasveer.jpg', stats: [['992', 'views'], ['48', 'likes'], ['19', 'comments']] }
      ]
    },
    /* Content creation tab: one section per page. alt.druv shows every 'content' video from the videos list above. */
    {
      id: 'altdruv', category: 'content', own: true, title: 'alt.druv', stat: '<b>1.1M+</b> views',
      role: 'My own page', channel: 'https://www.instagram.com/alt.druv/', button: 'open my page'
    },
    {
      id: 'mirabilia', category: 'content', title: 'Mirabilia Design Studio', stat: '<b>15K+</b> views',
      role: 'DOP and editor', channel: 'https://www.instagram.com/mirabiliadesignstudio/', button: 'open their page', kind: 'reel',
      videos: [
        { title: 'South Mumbai Maharani', link: 'https://www.instagram.com/p/DZ958kQswtU/', stats: [['8.1K', 'views'], ['127', 'likes'], ['72', 'comments']], poster: 'assets/mirabilia-maharani.jpg', small: true },
        { title: '6 Years, 1 Team', link: 'https://www.instagram.com/p/DZ1oPBTM_Wx/', stats: [['7.3K', 'views'], ['104', 'likes'], ['48', 'comments']], poster: 'assets/mirabilia-sixyears.jpg', small: true },
        { title: 'The Eternal Brainstorm Loop', link: 'https://www.instagram.com/p/DaMklzZMSFz/', stats: [['137', 'likes'], ['49', 'comments']], poster: 'assets/mirabilia-brainstorm.jpg', small: true }
      ]
    }
  ],
  /* ABOUT ME page. Put pictures in the assets folder and write their names here.
     An empty src shows as a marked spot on the review link and stays hidden on dhruvagal.co.in. */
  about: {
    photos: [
      { src: 'assets/me-set.jpg', caption: '' },
      { src: 'assets/me-selfie.jpg', caption: '' },
      { src: 'assets/me-jersey.jpg', caption: '' },
      { src: 'assets/me-desk.jpg', caption: '' }
    ],
    // a photo: { src, caption }   a silent clip: { loop: 'assets/x.mp4', poster: 'assets/x.jpg', caption }
    bloopers: [
      { loop: 'assets/me-pushups.mp4', poster: 'assets/me-pushups.jpg', caption: 'warming up between takes' },
      { loop: 'assets/me-sofa.mp4', poster: 'assets/me-sofa.jpg', caption: 'checking the frame' },
      { loop: 'assets/me-look.mp4', poster: 'assets/me-look.jpg', caption: 'caught pretending to work' }
    ]
  },
  /* QUESTIONS, shown on the home, contact, ad films, music videos and corporate films pages. [question, answer] */
  faq: [
    ['how much does a project cost?', 'It depends on the shoot days, the crew and the edit. Send me your idea on WhatsApp and I’ll send you a quote.'],
    ['how long does it take?', 'It depends on the project, so we agree on the dates before the shoot. If you need it sooner, I can rush it for a small extra cost.'],
    ['what do you take care of?', 'The full project, if you need it: idea and script, crew, gear and location, direction and shoot, then edit, colour and sound.'],
    ['do you shoot outside Mumbai?', 'Yes, all over India. Travel and stay are added to the quote.']
  ],
  photos: [
    {
      id: 'parth', category: 'artists', focus: '50% 29%', // focus: which part of the first photo the small card shows
      type: 'portrait shoot', title: 'Parth Srivastava', note: 'A portrait series with Parth Srivastava.',
      photos: ['assets/parth-1.jpg', 'assets/parth-2.jpg', 'assets/parth-3.jpg']
    },
    {
      id: 'boat-proposal', category: 'proposals', focus: '50% 47%',
      type: 'proposal shoot', title: 'The boat proposal', note: 'A proposal shoot on a boat.', shape: '3:4', // leave shape out for 2:3 photos
      photos: ['assets/proposal-1.jpg', 'assets/proposal-2.jpg', 'assets/proposal-3.jpg', 'assets/proposal-4.jpg', 'assets/proposal-5.jpg']
    }
  ]
};
