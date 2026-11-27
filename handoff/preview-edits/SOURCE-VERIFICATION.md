# Preview edit source verification

## Edit target

The attached JSON requests one change only: on `/`, the second project card image under the captured selector (`article:nth-of-type(2) img`) should change from `/assets/references/lohas-park-aerial.jpg` to the Centanet image URL below.

```text
https://hkcms.centanet.com/FileUpload/20260121/2894f334-c834-44db-8ecc-c6026f4eb447.jpg
```

The current source still uses `assets.lohasAerial` for project card 04, `西沙 / SIERRA SEA`, in `src/main.js`.

## Verification performed

On 2026-11-28, the direct image URL returned HTTP 200 with `content-type: image/jpeg`, and the downloaded image was 1600×900 RGB JPEG. The image depicts a high-rise residential complex with landscaped grounds, road access and mountains in the background. The direct asset has no caption or embedded project name.

The related Centaline article confirms the project context and name `SIERRA SEA`, describes it as a 西沙灣 development, and discusses mountain／sea／sky scenery and the wider 西沙 community:

<https://hk.centanet.com/info/property-news/%E4%B8%80%E6%89%8B%E5%BF%AB%E8%A8%8A/SIERRA-SEA-%E6%96%B0%E6%9C%9F%E6%95%B8%E7%99%BB%E5%A0%B4-%E8%A5%BF%E6%B2%99%E7%81%A3%E6%B4%BB%E5%8A%9B%E7%A4%BE%E5%8D%80%E4%B8%A8%E5%B1%B1-%E6%B5%B7-%E5%A4%A9%E5%A3%AF%E9%BA%97%E6%99%AF%E8%87%B3-%E8%B6%85%E5%A4%A7%E5%9E%8B%E6%9C%83%E6%89%80/194509>

## Limitation and safe implementation

The article establishes the project／district context but does not prove that this exact JPEG is a completed Sierra Sea site photo. Use the downloaded image only as a public location／atmosphere reference. Do not describe it as Sierra Sea's actual building, final view, or handover standard.

Recommended label:

```text
中原地產公開圖片／地段氛圍參考圖
```

Recommended alt:

```text
西沙及香港新界住宅群公開鳥瞰圖片，僅供參考，並非西沙 SIERRA SEA 實景
```

Recommended note:

```text
中原地產公開圖片，只作西沙／新界住宅地段氛圍參考；不代表西沙 SIERRA SEA 實景、個別單位景觀或最終交樓標準。
```

The local copy is `centanet-sierra-reference.jpg`. Keep the original URL in provenance metadata and do not hotlink it from the application.
