import React from 'react'
import { useRouteError } from 'react-router'

const Error = () => {

    const { status } = useRouteError()

    return (
        <div>Error page : {status}</div>
    )
}

export default Error