-- Зменшує зображення в DOCX, щоб урок вмістився на два аркуші
function Image(img)
  img.attributes.width = "40%"
  return img
end
