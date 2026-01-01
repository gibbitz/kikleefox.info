
import Carousel from './components/Carousel/Carousel'
import './App.css'

const images = [
  {
    title: 'picture 1',
    thumbpath: '/assets/images/thumbnails/en-pointe-4th.jpg',
    path: '/assets/images/en-pointe-4th.jpg',
    type: 'image'
  },
  {
    title: 'picture 4',
    thumbpath: '/assets/images/thumbnails/arabesque-eleve.jpg',
    path: '/assets/images/arabesque-eleve.jpg',
    type: 'image'
  },
  {
    title: 'picture 2',
    thumbpath: '/assets/images/thumbnails/tendu.jpg',
    path: '/assets/images/tendu.jpg',
    type: 'image'
  },
  {
    title: 'picture 5',
    thumbpath: '/assets/images/thumbnails/seconde_en_l-air.jpg',
    path: '/assets/images/seconde_en_l-air.jpg',
    type: 'image'
  },
  {
    title: 'picture 3',
    thumbpath: '/assets/images/thumbnails/arabesque.jpg',
    path: '/assets/images/arabesque.jpg',
    type: 'image'
  }
  ]
  const videos = [
  {
    title: 'Ballet 12/27/25',
    thumbpath: '/assets/video/thumbnails/te-turner.jpg',
    path: '/assets/video/te-turner.mp4',
    type: 'video'
  }, {
    title: 'Contemporary Choreography',
    thumbpath: '/assets/video/thumbnails/contemporary-26.jpg',
    path: '/assets/video/contemporary-26.mp4',
    type: 'video'
  } // ,
  // {
  //   title: 'video 2',
  //   thumbpath: '/assets/video/thumbnails/kira_fox-1.jpg',
  //   path: '/assets/video/IMG_7602.mp4',
  //   type: 'video'
  // },
  // {
  //   title: 'video 1',
  //   thumbpath: '/assets/video/thumbnails/kira_fox-0.jpg',
  //   path: '/assets/video/IMG_7601.mp4',
  //   type: 'video'
  // },
  // {
  //   title: 'video 2',
  //   thumbpath: '/assets/video/thumbnails/kira_fox-2.jpg',
  //   path: '/assets/video/audition-2024.mp4',
  //   type: 'video'
  // },
]
const contemporaryVideo = [

]
function App() {

  return (
   <main className="klf__page">
    <header className="klf__page__title">
      <h1>Kira Fox</h1>
    </header>
     <article className="klf__article">
      <header className="klf__article__title">
        <h2>Images</h2>
      </header>
      <Carousel classSuffix="ballet-images" slides={images} />
    </article>
    <article className="klf__article">
      <header className="klf__article__title">
        <h2>Video</h2>
      </header>
      <Carousel classSuffix="ballet-video" slides={videos} />
    </article>
   </main>
  )
}

export default App
