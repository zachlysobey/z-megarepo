import React from 'react'

const measurementId = 'G-79M67WPV7S'

const configureAnalytics = `
window['ga-disable-${measurementId}'] = navigator.doNotTrack === '1';
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${measurementId}');
`

export const onRenderBody = ({ setHeadComponents }) => {
    if (process.env.NODE_ENV !== 'production') return

    setHeadComponents([
        <script
            key="analytics-config"
            dangerouslySetInnerHTML={{ __html: configureAnalytics }}
        />,
        <script
            key="analytics-loader"
            async
            src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`}
        />,
    ])
}
