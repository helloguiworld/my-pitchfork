import Page from '../../components/Page'

import { useParams, Navigate } from 'react-router-dom'

import NewAccountTutorial from './NewAccountTutorial'
import UpdatesTutorial from './UpdatesTutorial'

import './styles.scss'
// export type TutorialsPageProps = {
// }
type TutorialsPageParams = {
    tutorial: string
}

export default function TutorialsPage() {
    const { tutorial } = useParams<TutorialsPageParams>()

    function selectTutorial(tutorial?: string) {
        switch (tutorial) {
            case 'new-account':
                return <NewAccountTutorial />
            case 'updates':
                return <UpdatesTutorial />
            case 'new-features':
                return <Navigate to="/tutorials/updates" replace />
            default:
                return <Navigate to="/" replace />
        }
    }

    return (
        <Page id='tutorials-page' hideHeader hideBanners>
            {selectTutorial(tutorial)}
        </Page>
    )
}
