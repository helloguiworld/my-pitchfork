import { ReactNode } from 'react'

import Notice from '../Notice'

import Squares from "react-activity/dist/Squares"

import './styles.scss'
export type ListProps = {
    className?: string
    header?: ReactNode
    items?: ReactNode[]
    footer?: ReactNode
    message?: string
    fetching?: boolean
    emptyMessage?: string
}

export default function List(props: ListProps) {
    return (
        <div className={'component-list' + (props.className ? ` ${props.className}` : '')}>
            {
                props.header &&
                <div className="component-list-header">
                    {props.header}
                </div>
            }

            {
                props.fetching ?
                    <Squares className='spaced' />
                    :
                    <>
                        {props.message && <span className='component-list-message'>{props.message}</span>}

                        {
                            props.items && props.items.length > 0 ?
                                props.items
                                :
                                <Notice>
                                    <p>{props.emptyMessage || 'NO ITEMS LISTED'}</p>
                                </Notice>
                        }

                        {props.footer}
                    </>
            }
        </div>
    )
}
