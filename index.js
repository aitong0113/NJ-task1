const fs = require('fs/promises');

// ========== 任務一：讀取會員清單 ==========
/**
 * 讀取指定路徑的 JSON 檔案，回傳解析後的會員陣列。
 * 使用 fs/promises 讀取 JSON 檔案
 * 
 *
 * @param {string} filePath - 會員 JSON 檔案的路徑（相對或絕對都可以）
 * @returns {Promise<Array<Object>>} 會員物件陣列
 *
 * @example
 *   const members = await readMembers('./fixtures/members.json');
 *   console.log(members[0].name); // '小華'
 * 
 * 
 * 流程：
 * readMembers() // 呼叫 readMembers，傳入檔案路徑
 * -> readFile() // 讀取檔案內容，回傳字串
 *  -> JSON.parse() // 解析字串成物件
 *  -> return members // 回傳會員陣列
 * 
 */
async function readMembers(filePath) {
  // TODO: 實作此函式
  // 提示：用 fs/promises 的 readFile，記得加 'utf-8'，再用 JSON.parse 轉成物件
  const data = await fs.readFile(filePath, 'utf-8');
  //fs. 是File System， Node.js 的檔案系統模組，提供了讀取和寫入檔案的功能
  const members = JSON.parse(data);
  // 把字串 '[{"name":"小華","level":"VIP"}]'轉成物件 [{name: '小華', level: 'VIP'}]
  return members;

}



// ========== 任務二：篩選 VIP 會員 ==========
/**
 * 從會員陣列中篩選出 level 為 "VIP" 的會員。
 * 使用 filter 篩選 VIP 會員
 *
 * @param {Array<Object>} members - 會員陣列
 * @returns {Array<Object>} 只包含 VIP 會員的新陣列
 *
 * @example
 * 輸入：
 * filterVIP([
  { name: '小華', level: 'VIP' },
  { name: '小美', level: 'normal' }

  輸出：
  [
  { name: '小華', level: 'VIP' }
  ]

  filter() 的基本長相是：陣列.filter(元素 => 條件)
 */
function filterVIP(members) {
  // TODO: 實作此函式
  // 提示：用 Array.prototype.filter，不要修改原陣列
  const vipMembers = members.filter(member => member.level === 'VIP');
  return vipMembers;
}






// ========== 任務三：計算會員剩餘點數總和 ==========
/**
 * 加總會員陣列中所有人的 credits 欄位。
 * 計算會員剩餘點數總和(使用 reduce 計算會員點數總和)
 *
 * @param {Array<{credits: number}>} members - 會員陣列
 * @returns {number} credits 總和，空陣列回傳 0
 *
 * @example
 *   sumCredits([{ credits: 120 }, { credits: 30 }]); // 150
 *   sumCredits([]);                                  // 0
 */
function sumCredits(members) {
  // TODO: 實作此函式
  // 提示：用 reduce，初始值給 0
  const totalCredits = members.reduce(
    (sum, member) => { return sum + member.credits}, 0  
  )
  return totalCredits;
}






// ========== 任務四：讀取環境變數 ==========
/**
 * 從 process.env 讀取健身房設定，組成設定物件。
 * 使用 process.env 讀取環境變數
 * 
 * 做一個getGymConfig()
 * 回傳物件，包含 gymName、adminName、defaultMembersPath 三個欄位
 *
 * 規則：
 * 如果沒值就給預設值：
 *   - GYM_NAME 未設定 → 預設 '未命名健身房'
 *   - ADMIN_NAME 未設定 → 預設 '尚未指派'
 *   - DEFAULT_MEMBERS_PATH → 原樣回傳（沒有預設值）
 *
 * @returns {{gymName: string, adminName: string, defaultMembersPath: string | undefined}}
 *
 * @example
 * 如果有值：
 *   process.env.GYM_NAME = 'FitClub'; 
 *   process.env.ADMIN_NAME = 'Leo';
 *   getGymConfig();
 *   // { gymName: 'FitClub', adminName: 'Leo', defaultMembersPath: undefined }
 */
function getGymConfig() {
  // TODO: 實作此函式
  // 提示：用 || 給預設值
  const gymName = process.env.GYM_NAME || '未命名健身房';
  const adminName = process.env.ADMIN_NAME || '尚未指派';
  const defaultMembersPath = process.env.DEFAULT_MEMBERS_PATH;

  return { gymName, adminName, defaultMembersPath };

}


/* 環境變數是把「會因環境不同而改變的設定」從程式碼中抽離出來，讓程式更安全、更容易部署、更容易多人協作。 

真正的密碼在開發者電腦的.env(不會被部署)


Ｑ：我把密碼放在 .env，那 GitHub 上沒有這個密碼，別人下載我的專案後不是缺密碼嗎？為什麼還能運作？

Ａ：別人的電腦也需要建立自己的 .env，裡面放自己的密碼。這樣就不會把密碼放在程式碼裡，也不會把密碼放在 GitHub 上了。
*/




// ========== 任務五：VIP 會員統計摘要（綜合題）==========
/**
 * 讀取會員檔案、篩出 VIP、回傳統計摘要。
 * 完成 VIP 會員統計摘要功能
 *
 * 可以（也建議）呼叫前面寫好的 readMembers / filterVIP / sumCredits。
 *
 * @param {string} filePath - 會員 JSON 檔案的路徑
 * @returns {Promise<{count: number, totalCredits: number, names: string[]}>}
 *
 * @example
 *   await getVIPSummary('./fixtures/members.json');
 *   // { count: 2, totalCredits: 320, names: ['小華', '阿強'] }
 */
async function getVIPSummary(filePath) {
  // TODO: 實作此函式
  // 步驟：
  //   1. 讀會員資料
  //   2. 篩出 VIP
  //   3. 算總點數、收集姓名
  //   4. 回傳 { count, totalCredits, names }

  const members = await readMembers(filePath);
  const vipMembers = filterVIP(members);
  const totalCredits = sumCredits(vipMembers);
  const names = vipMembers.map(member => member.name);
  const count = vipMembers.length;

  return { count, totalCredits, names };
}

module.exports = {
  readMembers,
  filterVIP,
  sumCredits,
  getGymConfig,
  getVIPSummary,
};
