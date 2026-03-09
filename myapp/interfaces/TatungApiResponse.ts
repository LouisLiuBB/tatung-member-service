export interface TatungApiResponse<T> {
  /**
   * 回傳資料
   */
  data: T;
  
  /**
   * 建立時間
   */
  timeStamp: string;
  
  /**
   * 回傳碼 (0表示成功，其他為錯誤)
   */
  code: string;
  
  /**
   * 回傳訊息(成功或錯誤訊息)
   */
  message: string;
}
