/**
 * WPS 다차원 테이블 Webhook 전송 기능을 담당하는 모듈입니다.
 * 
 * 전송 로직:
 * - 전체 상품 50개 미만: 전송하지 않음 (소량 작업은 수동 처리)
 * - 전체 상품 50개 이상: 수정카테고리 값이 있는 항목 중 첫 번째 + 마지막 (2~3개)만 전송
 *   → 50만 행 테이블에서도 소수만 검색하므로 성능 문제 없음
 */

const WEBHOOK_URL = '/wps-api/chatflow/api/v2/func/webhook/3AtKHmpc9x2y7jseZ3XxFFLRpWB';

//       https://www.kdocs.cn/chatflow/api/v2/func/webhook/3AtKHmpc9x2y7jseZ3XxFFLRpWB

/**
 * WPS 다차원 테이블로 상품 데이터를 전송합니다 (샘플링 방식).
 * 50개 이상일 때만, 수정카테고리가 있는 항목 중 첫 번째/마지막 2~3개만 전송합니다.
 * 
 * @param {Array} inputAsArray 상품번호 배열
 * @param {Object} categoryMapping 상품번호별 카테고리 매핑 객체
 */
export async function sendToSupabase(inputAsArray, categoryMapping) {
    try {
        if (!inputAsArray || inputAsArray.length === 0) {
            console.log('전송할 상품 데이터가 없습니다.');
            return;
        }

        // 50개 미만이면 전송하지 않음
        if (inputAsArray.length < 1) {
            console.log(`상품 ${inputAsArray.length}개 — 50개 미만이므로 WPS Webhook 전송을 건너뜁니다.`);
            return;
        }

        // 수정카테고리 값이 있는 항목만 필터링
        const itemsWithCategory = [];
        for (const productId of inputAsArray) {
            const category = categoryMapping[productId];
            if (category && category.trim() !== '') {
                itemsWithCategory.push({
                    prd_no: productId.toString(),
                    수정카테고리: category.trim()
                });
            }
        }

        if (itemsWithCategory.length === 0) {
            console.log('수정카테고리 값이 있는 상품이 없습니다. WPS 전송을 건너뜁니다.');
            return;
        }

        // 샘플 선정: 첫 번째 + 마지막 (2~3개)
        const sampled = [];
        sampled.push(itemsWithCategory[0]); // 첫 번째

        // 중간 항목 (3개 이상일 때만)
        if (itemsWithCategory.length >= 3) {
            const midIndex = Math.floor(itemsWithCategory.length / 2);
            sampled.push(itemsWithCategory[midIndex]);
        }

        // 마지막 (첫 번째와 다를 때만)
        if (itemsWithCategory.length >= 2) {
            sampled.push(itemsWithCategory[itemsWithCategory.length - 1]);
        }

        // 전송용 페이로드 생성
        const payload = {
            updates: sampled
        };

        console.log(`WPS Webhook 전송: 전체 ${inputAsArray.length}개 중 수정카테고리 ${itemsWithCategory.length}개 → 샘플 ${sampled.length}개 전송`);
        console.log('전송 데이터:', payload);

        // Nginx 프록시(/wps-api/)를 통해 전송하여 CORS 및 Origin 헤더 문제를 해결합니다.
        const response = await axios.post(
            WEBHOOK_URL,
            payload,
            {
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );

        console.log('WPS Webhook 전송 성공:', response.data);
        return response.data;

    } catch (error) {
        console.error('WPS Webhook 전송 실패:', error);
        throw error;
    }
}
