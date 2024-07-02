"use client";

import { useEffect } from 'react'

export default function Loading() {
    useEffect(() => {
        async function getLoader() {
            const { grid } = await import('ldrs')
            grid.register()
        }
        getLoader()
    }, [])
    return <l-grid
        size="100"
        speed="1.0"
        color="white"
    ></l-grid>
}

