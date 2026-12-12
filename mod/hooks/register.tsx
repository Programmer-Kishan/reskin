// real code
import type { Register } from "claude-code"

// when the session starts, do my thing, then carry on as normal
// - on(...) => takes event name and function to run when that event happens
// - $ => toolbox claude code gives us
export const register: Register = on => {
    on('session.start', async ($, e, next) => {
        $.ui.status("Hello World! Returns")
        return next(e) // continue its normal startup
    })
}

// claude code uses hot reloading, i.e it watches the folder and reloads the code on every save
