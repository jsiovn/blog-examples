// Backs 2026-12-05-chien-luoc-testing-pyramid-trophy-test-gi-truoc — mục 5.1, the
// runnable copy of averageRating (rating.js without `export`): the input no test
// touches, an empty review list, renders "NaN sao". Plain Node.
//
//   node testing-strategy/average-rating-nan.js
//
// Expected output:
//   3 review: 4
//   0 review: NaN
//   Render lên UI: NaN sao

function averageRating(reviews) {
  const sum = reviews.reduce((acc, review) => acc + review.stars, 0);
  return Math.round((sum / reviews.length) * 10) / 10;
}

// Case mà test duy nhất trong suite đã phủ
console.log("3 review:", averageRating([{ stars: 5 }, { stars: 4 }, { stars: 3 }]));

// Sản phẩm vừa lên kệ, chưa ai review — không test nào chạm tới case này
console.log("0 review:", averageRating([]));
console.log("Render lên UI:", `${averageRating([])} sao`);
