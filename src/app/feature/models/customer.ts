export interface Customer {
    indetityDocument: IndetityDocument;
    contactInformation: ContactInformation;
    personalInformation: PersonalInformation;
}

export interface IndetityDocument {
    documentNumber: string;
}

export interface ContactInformation {
    email: string;
    phone: string;
}

export interface PersonalInformation {
    address: string;
    meritalStatus: string;
}