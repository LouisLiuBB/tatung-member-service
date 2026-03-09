import { fetchApi } from '../helpers/fetchApi';
import { OauthToken } from '../interfaces/dto/OauthToken';
import { CheckUsernameUsedResponse } from '../interfaces/dto/CheckUsernameUsed';
import { SendConfirmCodeResponse } from '../interfaces/dto/SendConfirmCode';
import { VerifyConfirmCodeResponse } from '../interfaces/dto/VerifyConfirmCode';
import { RegisterAccountInput, RegisterAccountResponse } from '../interfaces/dto/RegisterAccount';
import { RegisterLinkInput, RegisterLinkResponse } from '../interfaces/dto/registerLink';
import { GetMemberInfoResponse, UpdateMemberInfoInput } from '../interfaces/dto/MemberInfo';
import { GetMemberVirCouponResponse, GetMemberCouponResponse } from '../interfaces/dto/MemberCoupon';

export class TatungService {

    static async getToken(username: string, password: string) {
        return fetchApi<OauthToken>(
            `${process.env.api_base_url}/newgateway/oauth/token`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    grant_type: 'password',
                    username,
                    password,
                    clientId: process.env.client_id,
                    clientSecret: process.env.client_secret,
                }),
            }
        );
    }

    /**
     * 檢查使用者名稱是否已被使用
     * @param username 使用者名稱
     * @returns API 回應結果
     */
    static async checkUsernameUsed(username: string): Promise<CheckUsernameUsedResponse> {
        return fetchApi<CheckUsernameUsedResponse>(
            `${process.env.api_base_url}/service/account/checkUsernameUsed`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username,
                    clientId: process.env.client_id,
                    clientSecret: process.env.client_secret,
                }),
            }
        );
    }

    /**
     * 發送驗證碼
     * @param username 使用者名稱
     * @returns API 回應結果
     */
    static async sendConfirmCode(username: string): Promise<SendConfirmCodeResponse> {
        return fetchApi<SendConfirmCodeResponse>(
            `${process.env.api_base_url}/service/account/sendconfirmcode`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username,
                    clientId: process.env.client_id,
                    clientSecret: process.env.client_secret,
                }),
            }
        );
    }

    /**
     * 驗證驗證碼     
     * @param username 使用者名稱
     * @param ticket SendConfirmCodeResponse.ticket
     * @param confirmCode SendConfirmCodeResponse.confirmCode
     * @returns API 回應結果
    */
    static async verifyConfirmCode(username: string, ticket: string, confirmCode: string): Promise<VerifyConfirmCodeResponse> {
        return fetchApi<VerifyConfirmCodeResponse>(
            `${process.env.api_base_url}/service/account/verifyconfirmcode`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    username,
                    ticket,
                    confirmCode,
                    clientId: process.env.client_id,
                    clientSecret: process.env.client_secret,
                }),
            }
        );
    }

    /**
     * 註冊帳號
     * @param input RegisterAccountInput
     * @returns API 回應結果
    */
    static async registerAccount(input: RegisterAccountInput): Promise<RegisterAccountResponse> {
        return fetchApi<RegisterAccountResponse>(
            `${process.env.api_base_url}/service/account/registeraccount`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            }
        );
    }

    /**
     * 註冊連結
     * @param input RegisterLinkInput
     * @returns API 回應結果
     */
    static async registerLink(input: RegisterLinkInput): Promise<RegisterLinkResponse> {
        return fetchApi<RegisterLinkResponse>(
            `${process.env.api_base_url}/service/account/registerlink`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(input),
            }
        );
    }

    /**
     * 取得會員資訊
     * @param accessToken OauthToken.access_token
     * @returns API 回應結果
     */
    static async getMemberInfo(accessToken: string): Promise<GetMemberInfoResponse> {
        return fetchApi<GetMemberInfoResponse>(
            `${process.env.api_base_url}/service/member/info`,
            {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${accessToken}` },
            }
        );
    }

    /**
     * 更新會員資訊
     * @param accessToken OauthToken.access_token
     * @param input UpdateMemberInfoInput
     * @returns API 回應結果
     */
    static async updateMemberInfo(accessToken: string, input: UpdateMemberInfoInput): Promise<GetMemberInfoResponse> {
        return fetchApi<GetMemberInfoResponse>(
            `${process.env.api_base_url}/service/member/info`,
            {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${accessToken}`,
                },
                body: JSON.stringify(input),
            }
        );
    }

    /**
     * 取得會員虛擬優惠券資訊
     * @param accessToken OauthToken.access_token
     * @returns API 回應結果
    */
    static async getMemberVirCoupon(accessToken: string): Promise<GetMemberVirCouponResponse> {
        return fetchApi<GetMemberVirCouponResponse>(
            `${process.env.api_base_url}/service/member/virtualcoupon`,
            {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${accessToken}` },
            }
        );
    }
    
    /**
     * 取得會員優惠券資訊
     * @param accessToken OauthToken.access_token
     * @returns API 回應結果
     */
    static async getMemberCoupon(accessToken: string): Promise<GetMemberCouponResponse> {
        return fetchApi<GetMemberCouponResponse>(
            `${process.env.api_base_url}/service/member/coupon?isActive=true`,
            {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${accessToken}` },
            }
        );
    }
}