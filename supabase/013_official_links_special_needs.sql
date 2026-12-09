-- ============================================================================
-- 公式サイト集に「特別支援」の教科を足す
--
-- このSQLですること
--   1. 特別支援教育教材ポータルサイト（国立特別支援教育総合研究所）を1件追加する
--   2. すでに入っている支援教材のサイト2件に、教科「特別支援」を付ける
--
-- 教科の「その他」は、教科が決まっていないサイトをまとめて出すための仕組みで、
-- データに「その他」と書く必要はありません（サイト側で判定します）。
--
-- 学年（grade）の列はそのまま残します。しぼり込みには出していませんが、
-- 1〜6年がそろったときにまた使えるようにしておくためです。
--
-- Supabase の SQL Editor に貼り付けて実行してください。
-- 同じURLのものは入れないので、何度実行しても増えません（安全です）。
-- ============================================================================

-- 1. 特別支援教育教材ポータルサイトを追加する
insert into official_links (name, url, description, when_to_use, category, subject, sort_order)
select v.name, v.url, v.description, v.when_to_use, v.category, v.subject, v.sort_order
from (values
  ('特別支援教育教材ポータルサイト｜国立特別支援教育総合研究所',
   'https://kyozai.nise.go.jp/',
   '国立特別支援教育総合研究所が運営する、教材・支援機器と実践事例のデータベースです。「聞く」「見る」「話す」「読む」「書く」などの困難さから探せます。',
   '読むこと・書くことが苦手な子への手立てを探したいときに。',
   '学級経営・生活指導', '特別支援', 54)
) as v(name, url, description, when_to_use, category, subject, sort_order)
where not exists (
  select 1 from official_links o where o.url = v.url
);

-- 2. すでに入っている支援教材のサイトに教科を付ける
update official_links set subject = '特別支援'
  where url = 'https://surapuri.jp/';

update official_links set subject = '特別支援・国語・算数'
  where url = 'https://smileplanet.net/';

-- 確認用：下を実行すると、特別支援のサイトが出ます（3件のはずです）
-- select name, subject from official_links where subject like '%特別支援%' order by sort_order;
