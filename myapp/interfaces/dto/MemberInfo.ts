import { TatungApiResponse }  from '../TatungApiResponse';

interface MemberInfo {
    serialNumber: string;
    name?: string;
    memberCardNumber?: string;
    memberCardNumberBarcode?: string;
    memberCardType?: string;
    sex?: 'M' | 'F';
    birthday?: string;
    email?: string;
    mobile?: string;
    homePhoneArea?: string;
    homePhone?: string;
    homePhoneExtension?: string;
    zip?: string;
    city?: string;
    district?: string;
    address?: string;
    registerFrom: string;
    phoneBarcode?: string;
    interestContent?: string;
    interestProduct?: string;
    favoriteShop?: string;
    marketSurvey?: string;
    effectiveDate?: string;
    expiryDate?: string;
    joinDate?: string;
    lastBuyDate?: string;
    point?: number;
    rateInfo?: string;
    memberClass?: string;
    appRegisterDate?: string;
    accountId?: number;
    accountEmail?: string;
    accountEmailActive?: boolean;
    accountMobile?: string;
    accountMobileActive?: boolean;
    ssoUserAccount?: string;
    ssoUserAccountActive?: boolean;
    }

export type GetMemberInfoResponse = TatungApiResponse<MemberInfo>;

export interface UpdateMemberInfoInput {
    name?: string;
    sex?: 'M' | 'F';
    birthday?: string;
    email?: string;
    homePhoneArea?: string;
    homePhone?: string;
    homePhoneExtension?: string;
    zip?: string;
    city?: string;
    district?: string;
    address?: string;
    phoneBarcode?: string;
    marketSurvey?: string;
    favoriteShop?: string;
    clientId: string;
    clientSecret: string;
}