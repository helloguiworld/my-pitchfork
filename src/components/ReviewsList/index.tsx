import { DynamicReview } from '../../services/myService'

import List from '../List'
import ReviewListCount from './ReviewListCount'
import ReviewCard from './ReviewCard'

import Squares from "react-activity/dist/Squares"

import './styles.scss'
export type ReviewsListProps = {
    message?: string
    reviews: DynamicReview[]
    fetching?: boolean
    count?: boolean | number
    small?: boolean
    headerTitle?: string
    headerContent?: JSX.Element | JSX.Element[]
    footerContent?: JSX.Element | JSX.Element[]
}

export default function ReviewsList(props: ReviewsListProps) {
    const hasHeader = Boolean(props.headerTitle || props.headerContent || props.count)
    const header = hasHeader ? (
        <>
            {props.headerTitle && <p className='reviews-list-title'>{props.headerTitle}</p>}
            {
                props.fetching ?
                    <Squares />
                    :
                    props.count &&
                    <ReviewListCount count={typeof props.count == 'number' ? props.count : props.reviews.length} />
            }
            {props.headerContent}
        </>
    ) : undefined

    const items = props.reviews.map((review: DynamicReview) =>
        <ReviewCard
            review={review}
            small={props.small}
            key={review.album.id}
        />
    )

    return (
        <List
            className="reviews-list"
            header={header}
            items={items}
            footer={props.footerContent}
            message={props.message}
            fetching={props.fetching}
            emptyMessage="NO REVIEW LISTED"
        />
    )
}
