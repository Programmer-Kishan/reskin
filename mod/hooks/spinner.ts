import type { Register } from 'claude-code'

const words = {
    requesting: "Opening the grimoire",
    thinking: 'Gathering mana',
    responding: "Surpassing my limits",
    "tool-input": "Drawing the blade",
    "tool-use": "Unleashing anti-magic"
}

export const registerSpinner: Register = on => {
    on("ui.render", { component: 'Spinner' }, ($, e, next) => {
        if (e.surface !== 'terminal') return next(e)

        const word = words[e.props.mode]

        return next({ ...e, props: { ...e.props, word} })
    })
}