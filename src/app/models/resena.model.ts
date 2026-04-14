export interface Resena {
    _id?: string,
    autorResena: string,
    associatedOferta: string,
    message?: string,
    createdAt?: Date,
    qualityAttributes: IQualityAttributes[]
}

export interface IQualityAttributes {
    label: 'Communication' | 'Professionalism' | 'Collaboration',
    value: 1 | 2 | 3 | 4 | 5
}