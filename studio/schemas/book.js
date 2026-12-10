export default {
  name: 'book',
  title: '本棚',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: '書名',
      type: 'string',
      validation: Rule => Rule.required(),
    },
    {
      name: 'author',
      title: '著者',
      type: 'string',
    },
    {
      name: 'affiliateUrl',
      title: 'アフィリエイトリンク',
      type: 'url',
      description: 'Amazonアソシエイト・楽天アフィリエイトなどで発行したリンクをそのまま貼り付け',
      validation: Rule => Rule.uri({ scheme: ['http', 'https'] }),
    },
    {
      name: 'linkLabel',
      title: 'リンクの表示名',
      type: 'string',
      initialValue: 'Amazonで見る',
      options: {
        list: ['Amazonで見る', '楽天で見る', '詳しく見る'],
      },
    },
    {
      name: 'comment',
      title: 'ひとこと（この本で変わったこと）',
      type: 'text',
      rows: 4,
      description: 'サイトでは「」付きの引用として表示されます',
    },
    {
      name: 'cover',
      title: '表紙画像（任意）',
      type: 'image',
      options: { hotspot: true },
      description: '未設定なら、書名と著者から文庫本風の表紙を自動で作ります',
    },
    {
      name: 'order',
      title: '表示順',
      type: 'number',
      description: '小さい数字が先に表示されます',
    },
    {
      name: 'isVisible',
      title: '公開する',
      type: 'boolean',
      initialValue: true,
    },
  ],
  orderings: [
    { title: '表示順', name: 'orderAsc', by: [{ field: 'order', direction: 'asc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'author', media: 'cover' },
  },
}
