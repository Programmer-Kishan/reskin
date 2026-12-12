// shape every theme must have
export type SpinnerMode = 'requesting' | 
'thinking' | 'responding' | 'tool-input' | 'tool-use'

export interface Theme {
    name: string
    description: string
    spinnerWords: Record<SpinnerMode, string>
}