import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { AnnouncementLoop } from './pages/AnnouncementLoop'
import { ChordTransposer } from './pages/ChordTransposer'
import { ChurchBulletin } from './pages/ChurchBulletin'
import { CompressPdf } from './pages/CompressPdf'
import { ConnectCard } from './pages/ConnectCard'
import { Creeds } from './pages/Creeds'
import { DiscussionGuide } from './pages/DiscussionGuide'
import { GivingStatements } from './pages/GivingStatements'
import { Home } from './pages/Home'
import { ImageConverter } from './pages/ImageConverter'
import { ImageResizer } from './pages/ImageResizer'
import { ImagesToPdf } from './pages/ImagesToPdf'
import { MemoryDeck } from './pages/MemoryDeck'
import { MergePdf } from './pages/MergePdf'
import { NotFound } from './pages/NotFound'
import { OrderOfService } from './pages/OrderOfService'
import { OrganizePdf } from './pages/OrganizePdf'
import { ParallelGospels } from './pages/ParallelGospels'
import { PassageFormatter } from './pages/PassageFormatter'
import { PrayerList } from './pages/PrayerList'
import { PreachingCalendar } from './pages/PreachingCalendar'
import { QrCode } from './pages/QrCode'
import { ReadingPlan } from './pages/ReadingPlan'
import { RequestTool } from './pages/RequestTool'
import { SermonLength } from './pages/SermonLength'
import { SermonOutline } from './pages/SermonOutline'
import { SignPdf } from './pages/SignPdf'
import { Sponsor } from './pages/Sponsor'
import { SplitPdf } from './pages/SplitPdf'
import { StudyWorksheet } from './pages/StudyWorksheet'
import { TextCleaner } from './pages/TextCleaner'
import { VerseGraphic } from './pages/VerseGraphic'
import { VolunteerScheduler } from './pages/VolunteerScheduler'
import { WorshipSlides } from './pages/WorshipSlides'

export function AppRoutes() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sponsor" element={<Sponsor />} />
        <Route path="/request" element={<RequestTool />} />
        <Route path="/tools/sermon-length" element={<SermonLength />} />
        <Route path="/tools/sermon-outline" element={<SermonOutline />} />
        <Route path="/tools/order-of-service" element={<OrderOfService />} />
        <Route path="/tools/discussion-guide" element={<DiscussionGuide />} />
        <Route path="/tools/reading-plan" element={<ReadingPlan />} />
        <Route path="/tools/verse-graphic" element={<VerseGraphic />} />
        <Route path="/tools/memory-deck" element={<MemoryDeck />} />
        <Route path="/tools/creeds" element={<Creeds />} />
        <Route path="/tools/merge-pdf" element={<MergePdf />} />
        <Route path="/tools/split-pdf" element={<SplitPdf />} />
        <Route path="/tools/organize-pdf" element={<OrganizePdf />} />
        <Route path="/tools/images-to-pdf" element={<ImagesToPdf />} />
        <Route path="/tools/compress-pdf" element={<CompressPdf />} />
        <Route path="/tools/sign-pdf" element={<SignPdf />} />
        <Route path="/tools/qr-code" element={<QrCode />} />
        <Route path="/tools/image-resizer" element={<ImageResizer />} />
        <Route path="/tools/image-converter" element={<ImageConverter />} />
        <Route path="/tools/connect-card" element={<ConnectCard />} />
        <Route path="/tools/preaching-calendar" element={<PreachingCalendar />} />
        <Route path="/tools/passage-formatter" element={<PassageFormatter />} />
        <Route path="/tools/volunteer-scheduler" element={<VolunteerScheduler />} />
        <Route path="/tools/text-cleaner" element={<TextCleaner />} />
        <Route path="/tools/church-bulletin" element={<ChurchBulletin />} />
        <Route path="/tools/worship-slides" element={<WorshipSlides />} />
        <Route path="/tools/giving-statements" element={<GivingStatements />} />
        <Route path="/tools/chord-transposer" element={<ChordTransposer />} />
        <Route path="/tools/prayer-list" element={<PrayerList />} />
        <Route path="/tools/announcement-loop" element={<AnnouncementLoop />} />
        <Route path="/tools/parallel-gospels" element={<ParallelGospels />} />
        <Route path="/tools/study-worksheet" element={<StudyWorksheet />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  )
}

export default function App() {
  return <AppRoutes />
}
