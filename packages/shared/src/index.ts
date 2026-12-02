export type ServiceType = 'flight' | 'hotel' | 'tour' | 'tourist-visa' | 'work-permit' | 'umrah';
export type CaseStage = 'new' | 'review' | 'in-progress' | 'awaiting-client' | 'completed';
export interface LeadInput { name:string; service:string; consent:boolean }
export const isValidLead=(v:unknown):v is LeadInput=>{if(!v||typeof v!=='object')return false;const x=v as Record<string,unknown>;return typeof x.name==='string'&&x.name.trim().length>=2&&typeof x.service==='string'&&x.consent===true};
