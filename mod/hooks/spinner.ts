import type { Register } from 'claude-code'
import { fiveLeaf } from "../themes/five-leaf"

const words = fiveLeaf.spinnerWords

export const registerSpinner: Register = on => {
    on("ui.render", { component: 'Spinner' }, ($, e, next) => {
        if (e.surface !== 'terminal') return next(e)

        const word = words[e.props.mode]

        return next({ ...e, props: { ...e.props, word} })
    })
}