# Rich Text

- **Widget ID:** `com.mendix.widget.custom.richtext.RichText`
- **Type:** PLUGGABLEWIDGET
- **Version:** 5.2.0

## MDL Example

```sql
PLUGGABLEWIDGET 'com.mendix.widget.custom.richtext.RichText' widget1 {
  imagesourcecontent slot1 {
    -- widgets for `imageSourceContent`
  }
  customfont item1   -- one entry of `customFonts`
  advancedconfig item2   -- one entry of `advancedConfig`
}
```

## Properties

| Property | Type | Required | Default | Values / notes | Group | Description |
|----------|------|----------|---------|----------------|-------|-------------|
| `stringAttribute` | attribute | Yes |  |  | General::Data source | The attribute used for the content of the text editor, recommendation is to use an unlimited string data type. |
| `enableStatusBar` | boolean | Yes | false |  | General::General | Show a status bar at the bottom of the editor displaying document metrics |
| `preset` | enumeration | Yes | basic | `basic` \| `standard` \| `full` \| `custom` | General::Toolbar | Toolbar |
| `toolbarLocation` | enumeration | Yes | top | `auto` \| `top` \| `bottom` \| `hide` | General::Toolbar | Location |
| `readOnlyStyle` | enumeration | Yes | text | `text` \| `bordered` \| `readPanel` | General::Editability | How the rich text editor will appear in read-only mode. |
| `widthUnit` | enumeration | Yes | percentage | `pixels` \| `percentage` | Dimensions::Dimensions | Width unit |
| `width` | integer | Yes | 100 |  | Dimensions::Dimensions | Width |
| `heightUnit` | enumeration | Yes | pixels | `percentageOfWidth` \| `pixels` \| `percentageOfParent` \| `percentageOfView` | Dimensions::Dimensions | Height unit |
| `height` | integer | Yes | 250 |  | Dimensions::Dimensions | Height |
| `minHeightUnit` | enumeration | Yes | pixels | `none` \| `pixels` \| `percentageOfParent` \| `percentageOfView` | Dimensions::Dimensions | Minimum Height unit |
| `minHeight` | integer | Yes | 250 |  | Dimensions::Dimensions | Minimum height |
| `maxHeightUnit` | enumeration | Yes | none | `none` \| `pixels` \| `percentageOfParent` \| `percentageOfView` | Dimensions::Dimensions | Maximum Height unit |
| `maxHeight` | integer | Yes | 250 |  | Dimensions::Dimensions | Maximum height |
| `OverflowY` | enumeration | Yes | auto | `auto` \| `scroll` \| `hidden` | Dimensions::Dimensions | Vertical Overflow |
| `onChange` | action |  |  |  | Events::Events | On change |
| `onFocus` | action |  |  |  | Events::Events | On enter |
| `onBlur` | action |  |  |  | Events::Events | On leave |
| `onLoad` | action |  |  |  | Events::Events | On load |
| `onChangeType` | enumeration | Yes | onLeave | `onLeave` \| `onDataChange` | Events::On change behavior | On change type |
| `spellCheck` | boolean | Yes | false |  | Advanced::Advanced | Enable spell checking |
| `linkValidation` | boolean | Yes | true |  | Advanced::Advanced | If enabled, only valid URLs will be accepted in links. |
| `customFonts` | object |  |  | list; 2 sub-properties below | Advanced::Advanced | Custom fonts |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ `fontName` | string |  |  |  |  | A title for this font combination (e.g., Arial). |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ `fontStyle` | string |  |  |  |  | The full CSS font-family declaration that will be applied (e.g., arial, helvetica, sans-serif). |
| `imageSource` | datasource |  |  | list | Advanced::Advanced | Selectable images |
| `imageSourceContent` | widgets |  |  |  | Advanced::Advanced | Content of a image uploader |
| `enableDefaultUpload` | boolean | Yes | true |  | Advanced::Advanced | Allows uploading images from the device. This covers the image dialog's upload tab, dragging and dropping image files onto the editor, and pasting images from the clipboard. Uploaded images are embedded in the content as base64. |
| `statusBarContent` | enumeration | Yes | wordCount | `wordCount` \| `characterCount` \| `characterCountHtml` | Advanced::Advanced | Choose what to display in the status bar |
| `styleDataFormat` | enumeration | Yes | inline | `inline` \| `class` | Advanced::Advanced | Choose how to render styling attribute in HTML |
| `dialogStyle` | enumeration | Yes | inline | `inline` \| `focused` | Advanced::Advanced | How the insert image, insert video and insert link dialogs are presented. Inline anchors the dialog to the toolbar button it was opened from. Focused shows the dialog centered on the screen over a dimmed page, keeping the keyboard inside it until it is closed. |
| `toolbarConfig` | enumeration | Yes | basic | `basic` \| `advanced` | Custom toolbar::Custom toolbar | Toolbar group |
| `history` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Edit History |
| `fontStyle` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Font style |
| `fontScript` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Font script |
| `list` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | List |
| `indent` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Indentation |
| `embed` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Embedded media |
| `align` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Alignment |
| `code` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Syntax |
| `fontColor` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Font colors |
| `header` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Content type |
| `view` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | View |
| `remove` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Removal |
| `tableBetter` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Table |
| `helpButton` | boolean | Yes | true |  | Custom toolbar::Custom toolbar | Show a help button that opens a keyboard shortcuts dialog. Only visible when the full toolbar is shown. |
| `advancedConfig` | object |  |  | list; 1 sub-properties below | Custom toolbar::Custom toolbar | Advanced groups |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ `ctItemType` | enumeration | Yes | separator | `separator` \| `undo` \| `redo` \| `bold` \| `italic` \| `underline` \| `strike` \| `superScript` \| `subScript` \| `orderedList` \| `bulletList` \| `lowerAlphaList` \| `checkList` \| `minIndent` \| `plusIndent` \| `direction` \| `link` \| `image` \| `video` \| `formula` \| `blockquote` \| `code` \| `codeBlock` \| `viewCode` \| `leftAlign` \| `centerAlign` \| `rightAlign` \| `justifyAlign` \| `font` \| `size` \| `color` \| `background` \| `header` \| `fullscreen` \| `clean` \| `tableBetter` |  | Button Type |

## Child Slots (curly-brace blocks)

| MDL keyword | Widget property |
|-------------|----------------|
| `imagesourcecontent` | `imageSourceContent` |

## Object Lists (repeating child entries)

### `customfont` → property `customFonts`

Item properties:

| Property | Operation |
|----------|-----------|
| `fontName` | primitive |
| `fontStyle` | primitive |

### `advancedconfig` → property `advancedConfig`

Item properties:

| Property | Operation |
|----------|-----------|
| `ctItemType` | primitive |

---

Regenerated by `mxcli widget docs` and by `refresh catalog`. For the same data live from the `.mpk` — including anything added by a widget upgrade since this file was written — run `mxcli widget describe richtext -p <app.mpr>`.
