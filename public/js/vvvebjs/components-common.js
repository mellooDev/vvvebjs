/**
 * Vvveb
 *
 * Copyright (C) 2021  Ziadin Givan
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU Affero General Public License as
 * published by the Free Software Foundation, either version 3 of the
 * License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU Affero General Public License for more details.
 *
 * You should have received a copy of the GNU Affero General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 *
 * https://github.com/givanz/Vvveb
 */

bgcolorClasses = ["bg-primary", "bg-secondary", "bg-success", "bg-danger", "bg-warning", "bg-info", "bg-body-secondary", "bg-dark", "bg-white"]

bgcolorSelectOptions = [{
	value: "Default",
	text: ""
},{
	value: "bg-primary",
	text: "Primary"
},{
	value: "bg-secondary",
	text: "Secondary"
},{
	value: "bg-success",
	text: "Success"
},{
	value: "bg-danger",
	text: "Danger"
},{
	value: "bg-warning",
	text: "Warning"
},{
	value: "bg-info",
	text: "Info"
},{
	value: "bg-body-secondary",
	text: "Light"
},{
	value: "bg-dark",
	text: "Dark"
},{
	value: "bg-white",
	text: "White"
}];

function changeNodeName(node, newNodeName) {
	let newNode;
	newNode = document.createElement(newNodeName);
	attributes = node.attributes;
	
	for (i = 0, len = attributes.length; i < len; i++) {
		newNode.setAttribute(attributes[i].nodeName, attributes[i].nodeValue);
	}

	while (node.hasChildNodes()) {
		newNode.appendChild(node.removeChild(node.firstChild))
	}
	
	node.replaceWith(newNode);
	
	return newNode;
}

let base_sort = 1000;//start sorting for base component from 100 to allow extended properties to be first
let style_section = 'style';
let advanced_section = 'advanced';

Vvveb.Components.add("_base", {
    name: "Element",
	properties: [{
        key: "element_header",
        inputtype: SectionInput,
        name:false,
        sort:base_sort++,
        data: {header:"General"},
    },{
        name: "Id",
        key: "id",
        htmlAttr: "id",
        sort: base_sort++,
        inline:false,
        col:6,
        inputtype: TextInput
    },{
        name: "Title",
        key: "title",
        htmlAttr: "title",
        sort: base_sort++,
        inline:false,
        col:6,
        inputtype: TextInput
    },{
        name: "Class",
        key: "class",
        htmlAttr: "class",
        sort: base_sort++,
        inline:false,
        col:12,
		inputtype: TagsInput,
		data: {
			allowFreeText:true,
			//get all classes used on the page
			data:[...[...document.querySelectorAll("[class]")].reduce((s, e) =>
				(e.classList.forEach(c => s.add(c)), s), new Set())].sort(),
		},
    }
   ]
});    

//display
Vvveb.Components.extend("_base", "_base", {
	 properties: [{
        key: "display_header",
        inputtype: SectionInput,
        name:false,
        sort: base_sort++,
        section: style_section,
        data: {header:"Display"},
    }, {
        //linked styles notice message
        name:"",
        key: "linked_styles_check",
        sort: base_sort++,
        section: style_section,
        inline:false,
        col:12,
        inputtype: NoticeInput,
        data: {
		type:'warning',
		title:'Linked styles',
		text:'This element shares styles with other <a class="linked-elements-hover" href="javascript:void()"><b class="elements-count">4</b> elements</a>, to apply styles <b>only for this element</b> enter a <b>unique id</b> eg: <i>marketing-heading</i> in in <br/><a class="id-input" href="#content-tab" role="tab" aria-controls="components" aria-selected="false" href="#content-tab">Content > General > Id</a>.<br/><span class="text-muted small"></span>',
		},
		afterInit:function(node, inputElement) {
			let selector = Vvveb.StyleManager.getSelectorForElement(node);
			let elements = window.FrameDocument.querySelectorAll(selector);

			if (elements.length <= 1) {
				if (inputElement.style) {
					inputElement.style.display = "none";
				}
			} else {
				inputElement.style.display = "";
				inputElement.querySelector(".elements-count").innerHTML = elements.length;
				inputElement.querySelector(".text-muted").innerHTML = selector;
				
				inputElement.querySelector(".id-input", inputElement).addEventListener("click", (event) => {
					document.querySelectorAll(".content-tab a").forEach(e => e.click());
					
					setTimeout(function () { 
						let idInput = document.querySelectorAll("[name=id]");
						idInput.forEach(el => {if (el.offsetParent) el.focus()});/*
						idInput.forEach(el => el .dispatchEvent(new FocusEvent("focusin", {
							bubbles: true,
							cancelable: false
						})));*/
					}, 700);
					
					event.preventDefault();
					return false;
				});
				
				inputElement.querySelector(".linked-elements-hover").addEventListener("mouseenter", function (){
					elements.forEach( e => e.style.outline = "2px dotted blue");
				});
				
				inputElement.querySelector(".linked-elements-hover").addEventListener("mouseleave", function (){
					elements.forEach( e => e.style.outline = "");
				});
			}
		},	 
    },{
        name: "Display",
        key: "display",
        htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: SelectInput,
        validValues: ["block", "inline", "inline-block", "none"],
        data: {
            options: [{
                value: "block",
                text: "Block"
            },{
                value: "inline",
                text: "Inline"
            },{
                value: "inline-block",
                text: "Inline Block"
            },{
                value: "inline-block",
                text: "Inline Block"
            },{
                value: "flex",
                text: "Flex"
            },{
                value: "inline-flex",
                text: "Inline Flex"
            },{
                value: "grid",
                text: "Grid"
            },{
                value: "inline-grid",
                text: "Inline grid"
            },{
                value: "table",
                text: "Table"
            },{
                value: "table-row",
                text: "Table Row"
            },{
                value: "list-item",
                text: "List Item"
            },{
                value: "inherit",
                text: "Inherit"
            },{
                value: "initial",
                text: "Initial"
            },{
                value: "none",
                text: "none"
            }]
        }
    },{
        name: "Position",
        key: "position",
        htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: SelectInput,
        validValues: ["static", "fixed", "relative", "absolute"],
        data: {
            options: [{
                value: "static",
                text: "Static"
            },{
                value: "fixed",
                text: "Fixed"
            },{
                value: "relative",
                text: "Relative"
            },{
                value: "absolute",
                text: "Absolute"
            }]
        }
    },{
        name: "Top",
        key: "top",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        parent:"",
        inputtype: CssUnitInput
	},{
        name: "Left",
        key: "left",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        parent:"",
        inputtype: CssUnitInput
    },{
        name: "Bottom",
        key: "bottom",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        parent:"",
        inputtype: CssUnitInput
	},{
        name: "Right",
        key: "right",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        parent:"",
        inputtype: CssUnitInput
    },{
        name: "Float",
        key: "float",
        htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:12,
        inline:false,
        inputtype: RadioButtonInput,
        data: {
			extraclass:"btn-group-sm btn-group-fullwidth",
            options: [{
                value: "none",
                icon:"la la-times",
                //text: "None",
                title: "None",
                checked:true,
            },{
                value: "left",
                //text: "Left",
                title: "Left",
                icon:"la la-align-left",
                checked:false,
            },{
                value: "right",
                //text: "Right",
                title: "Right",
                icon:"la la-align-right",
                checked:false,
            }],
         }
	},{
        name: "Opacity",
        key: "opacity",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:12,
		inline:false,
        parent:"",
        inputtype: RangeInput,
        data:{
			max: 1, //max zoom level
			min:0,
			step:0.1
       },
	},{
        name: "Background",
        key: "background-color",
        sort: base_sort++,
		section: style_section,
        col:12,
		inline:true,
		htmlAttr: "style",
        inputtype: ColorInput,
	},{
        name: "Text Color",
        key: "color",
        sort: base_sort++,
		section: style_section,
        col:12,
		inline:true,
		htmlAttr: "style",
        inputtype: ColorInput,
  	}]
});    

//Typography
let ComponentBaseTypography = {
	 properties: [{
		key: "typography_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Typography"},
 
	},{
        name: "Font size",
        key: "font-size",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Font weight",
        key: "font-weight",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "100",
				text: "Thin"
			},{
				value: "200",
				text: "Extra-Light"
			},{
				value: "300",
				text: "Light"
			},{
				value: "400",
				text: "Normal"
			},{
				value: "500",
				text: "Medium"
			},{
				value: "600",
				text: "Semi-Bold"
			},{
				value: "700",
				text: "Bold"
			},{
				value: "800",
				text: "Extra-Bold"
			},{
				value: "900",
				text: "Ultra-Bold"
			}],
		}
    },{
        name: "Font family",
        key: "font-family",
        htmlAttr: "style",
        sort: base_sort++,
        section: style_section,
        col:12,
        inline:false,
        inputtype: SelectInput,
        data: {
			options: fontList
		}
	},{
        name: "Text align",
        key: "text-align",
        htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:12,
        inline:false,
        inputtype: RadioButtonInput,
        data: {
			extraclass:"btn-group-sm btn-group-fullwidth",
            options: [{
                value: "",
                icon:"la la-times",
                //text: "None",
                title: "None",
                checked:true,
            },{
                value: "left",
                //text: "Left",
                title: "Left",
                icon:"la la-align-left",
                checked:false,
            },{
                value: "center",
                //text: "Center",
                title: "Center",
                icon:"la la-align-center",
                checked:false,
            },{
                value: "right",
                //text: "Right",
                title: "Right",
                icon:"la la-align-right",
                checked:false,
            },{
                value: "justify",
                //text: "justify",
                title: "Justify",
                icon:"la la-align-justify",
                checked:false,
            }],
        },
	},{
        name: "Line height",
        key: "line-height",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Letter spacing",
        key: "letter-spacing",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Text decoration",
        key: "text-decoration-line",
        htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:12,
        inline:false,
        inputtype: RadioButtonInput,
        data: {
			extraclass:"btn-group-sm btn-group-fullwidth",
            options: [{
                value: "none",
                icon:"la la-times",
                //text: "None",
                title: "None",
                checked:true,
            },{
                value: "underline",
                //text: "Left",
                title: "underline",
                icon:"la la-long-arrow-alt-down",
                checked:false,
            },{
                value: "overline",
                //text: "Right",
                title: "overline",
                icon:"la la-long-arrow-alt-up",
                checked:false,
            },{
                value: "line-through",
                //text: "Right",
                title: "Line Through",
                icon:"la la-strikethrough",
                checked:false,
            },{
                value: "underline overline",
                //text: "justify",
                title: "Underline Overline",
                icon:"la la-arrows-alt-v",
                checked:false,
            }],
        },
	},{
		name: "Decoration Color",
		key: "text-decoration-color",
		sort: base_sort++,
		section: style_section,
		col:12,
		inline:true,
		htmlAttr: "style",
		inputtype: ColorInput,
	},{
		name: "Decoration style",
		key: "text-decoration-style",
		htmlAttr: "style",
		sort: base_sort++,
		section: style_section,
		col:12,
		inline:true,
		inputtype: SelectInput,
        data: {
	options: [{
			value: "",
			text: "Default"
		},{	
			value: "solid",
			text: "Solid"
		},{
			value: "wavy",
			text: "Wavy"
		},{
			value: "dotted",
			text: "Dotted"
		},{
			value: "dashed",
			text: "Dashed"
		},{
			value: "double",
			text: "Double"
	}],
	}
  }]
}

Vvveb.Components.extend("_base", "_base", ComponentBaseTypography);
    
//Size
let ComponentBaseSize = {
	 properties: [{
		key: "size_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Size", expanded:false},
	},{
        name: "Width",
        key: "width",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Height",
        key: "height",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Min Width",
        key: "min-width",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Min Height",
        key: "min-height",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Max Width",
        key: "max-width",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Max Height",
        key: "max-height",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    }]
}

Vvveb.Components.extend("_base", "_base", ComponentBaseSize);

//Margin
let ComponentBaseMargin = {
	 properties: [{
		key: "margins_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Margin", expanded:false},
	},{
        name: "Top",
        key: "margin-top",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Right",
        key: "margin-right",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Bottom",
        key: "margin-bottom",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Left",
        key: "margin-left",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    }]
}

Vvveb.Components.extend("_base", "_base", ComponentBaseMargin);

//Padding
let ComponentBasePadding = {

	 properties: [{
		key: "paddings_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Padding", expanded:false},
	},{
        name: "Top",
        key: "padding-top",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Right",
        key: "padding-right",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Bottom",
        key: "padding-bottom",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Left",
        key: "padding-left",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    }]
}

Vvveb.Components.extend("_base", "_base", ComponentBasePadding);


//Border
Vvveb.Components.extend("_base", "_base", {
	 properties: [{
		key: "border_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Border", expanded:false},
	 },{        
        name: "Style",
        key: "border-style",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:12,
		inline:false,
        inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "solid",
				text: "Solid"
			},{
				value: "dotted",
				text: "Dotted"
			},{
				value: "dashed",
				text: "Dashed"
			}],
		}
	},{
        name: "Width",
        key: "border-width",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
   	},{
        name: "Color",
        key: "border-color",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
		htmlAttr: "style",
        inputtype: ColorInput,
	}]
});    



//Border radius
Vvveb.Components.extend("_base", "_base", {
	 properties: [{
		key: "border_radius_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Border radius", expanded:false},
	},{
        name: "Top Left",
        key: "border-top-left-radius",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
	},{
        name: "Top Right",
        key: "border-top-right-radius",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Bottom Left",
        key: "border-bottom-left-radius",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    },{
        name: "Bottom Right",
        key: "border-bottom-right-radius",
		htmlAttr: "style",
        sort: base_sort++,
		section: style_section,
        col:6,
		inline:false,
        inputtype: CssUnitInput
    }]
});    

//Background image
Vvveb.Components.extend("_base", "_base", {
	 properties: [{
		key: "background_image_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: style_section,
		data: {header:"Background Image", expanded:false},
	 },{
        name: "Image",
        key: "Image",
        sort: base_sort++,
		section: style_section,
		//htmlAttr: "style",
        inputtype: ImageInput,
        
        init: function(node) {
			let image = node.style.backgroundImage.replace(/url\(['"]?([^"\)$]+?)['"]?\).*/, '$1');
			return image;
        },

		onChange: function(node, value) {
			
			Vvveb.StyleManager.setStyle(node, "background-image", 'url(' + value + ')');
			
			return node;
		}        

   	},{
        name: "Repeat",
        key: "background-repeat",
        sort: base_sort++,
		section: style_section,
		htmlAttr: "style",
        inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "repeat-x",
				text: "repeat-x"
			},{
				value: "repeat-y",
				text: "repeat-y"
			},{
				value: "no-repeat",
				text: "no-repeat"
			}],
		}
   	},{
        name: "Size",
        key: "background-size",
        sort: base_sort++,
		section: style_section,
		htmlAttr: "style",
        inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "contain",
				text: "contain"
			},{
				value: "cover",
				text: "cover"
			}],
		}
   	},{
        name: "Position x",
        key: "background-position-x",
        sort: base_sort++,
		section: style_section,
		htmlAttr: "style",
        col:6,
		inline:true,
		inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "center",
				text: "center"
			},{	
				value: "right",
				text: "right"
			},{
				value: "left",
				text: "left"
			}],
		}
   	},{
        name: "Position y",
        key: "background-position-y",
        sort: base_sort++,
		section: style_section,
		htmlAttr: "style",
        col:6,
		inline:true,
		inputtype: SelectInput,
        data: {
			options: [{
				value: "",
				text: "Default"
			},{	
				value: "center",
				text: "center"
			},{	
				value: "top",
				text: "top"
			},{
				value: "bottom",
				text: "bottom"
			}],
		}
    }]
});    


//Device visibility
let ComponentDeviceVisibility = {
	 properties: [{
		key: "visibility_header",
		inputtype: SectionInput,
		name:false,
		sort: base_sort++,
		section: advanced_section,
		data: {header:"Hide based on device screen width"},
	},{
        name: "Extra small devices",
        key: "hidexs",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-xs-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-xs-none",
            off: ""
        }
	},{
        name: "Small devices",
        key: "hidesm",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-sm-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-sm-none",
            off: ""
        }
	},{
        name: "Medium devices",
        key: "hidemd",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-md-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-md-none",
            off: ""
        }
	},{
        name: "Large devices",
        key: "hidelg",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-lg-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-lg-none",
            off: ""
        }
	},{
        name: "Xl devices",
        key: "hidexl",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-xl-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-xl-none",
            off: ""
        }
	},{
        name: "Xxl devices",
        key: "hidexxl",
        col:6,
		inline:true,
		sort: base_sort++,
		section: advanced_section,
        htmlAttr: "class",
        validValues: ["d-xxl-none"],
        inputtype: ToggleInput,
        data: {
            on: "d-xxl-none",
            off: ""
        }
    }]
};

Vvveb.Components.extend("_base", "_base", ComponentDeviceVisibility);

const EventActions = {
    click: [
        { value: "goto_link", text: "Chuyển đến đường dẫn" },
        { value: "change_color", text: "Đổi màu nền" },
        { value: "show_alert", text: "Hiển thị thông báo" },
    ],
    dblclick: [
        { value: "show_alert", text: "Hiển thị thông báo" },
        { value: "hide_element", text: "Ẩn phần tử" },
    ],
    mouseenter: [
        { value: "change_color", text: "Đổi màu nền" },
        { value: "show_tooltip", text: "Hiển thị tooltip" },
    ],
    mouseleave: [{ value: "reset_color", text: "Khôi phục màu nền" }],
};

function clearAllEventData(node) {
    // Xóa các listener
    if (node.__custom_event_types__ && node.__custom_event_handlers__) {
        node.__custom_event_types__.forEach((t, idx) => {
            node.removeEventListener(t, node.__custom_event_handlers__[idx]);
        });
    }
    node.__custom_event_types__ = [];
    node.__custom_event_handlers__ = [];

    // Reset attributes
    node.removeAttribute("data-event-type");
    node.removeAttribute("data-event-action");
    node.removeAttribute("data-event-code");
    node.removeAttribute("data-events");
}

let CustomEventHandle = {
    properties: [
        {
            name: false,
            key: "Event header",
            inputtype: SectionInput,
            data: { header: "Event Select" },
            section: advanced_section,
            sort: base_sort++,
        },
        {
            name: "Event Handle",
            key: "event-type",
            inputtype: SelectInput,
            htmlAttr: "data-event-type",
            section: advanced_section,
            data: {
                options: [
                    { value: "", text: "none" },
                    { value: "click", text: "Click" },
                    { value: "dblclick", text: "Double Click" },
                    { value: "mouseenter", text: "Hover" },
                    { value: "mouseleave", text: "Mouse Leave" },
                ],
            },
            sort: base_sort++,
            onChange: function (node, value, input) {
                // Đọc data-events (JSON) hoặc khởi tạo mới
                let events = {};
                try {
                    events = JSON.parse(
                        node.getAttribute("data-events") || "{}"
                    );
                } catch (e) {
                    events = {};
                }

                if (value === "") {
                    clearAllEventData(node);

                    CustomEventHandle.init(node);

                    return node;
                }

                // Khi chọn event-type, cập nhật lại action-type
                let actions = EventActions[value] || [];
                actions = actions.map((a) =>
                    typeof a === "string" ? { value: a, text: a } : a
                );
                // Cập nhật lại data.options của property event-action
                let prop = CustomEventHandle.properties.find(
                    (p) => p.key === "event-action"
                );
                if (prop) {
                    prop.data.options = actions;
                }
                // Lấy action đã lưu cho event-type này (nếu có)
                let currentAction =
                    events[value] && events[value].action
                        ? events[value].action
                        : actions[0]
                        ? actions[0].value
                        : "";
                // Nếu action hiện tại không hợp lệ với event mới, reset về action đầu tiên
                if (!actions.some((a) => a.value === currentAction)) {
                    currentAction = actions[0] ? actions[0].value : "";
                }
                // Lưu lại event-type đang chọn để hiển thị đúng khi vào lại panel
                node.setAttribute("data-event-type", value);
                // Lưu lại action cho event-type này vào data-events
                if (!events[value]) events[value] = {};
                events[value].action = currentAction;
                // Nếu đã có code cho event này thì giữ lại, chưa có thì để rỗng
                if (!("code" in events[value])) events[value].code = "";
                node.setAttribute("data-events", JSON.stringify(events));
                // Render lại property panel để cập nhật UI

                console.log("check loadNodeComponentProperties", Vvveb.Builder.loadNodeComponentProperties);

                if (
                    typeof Vvveb !== "undefined" &&
                    Vvveb.Builder &&
                    typeof Vvveb.Builder.loadNodeComponent ===
                        "function" &&
                    Vvveb.Builder.selectedEl
                ) {
                    Vvveb.Builder.loadNodeComponent(Vvveb.Builder.selectedEl);
                } else {
                    console.log("LoadNode doesnt work");
                }

                setTimeout(() => {
                    if (typeof CustomEventHandle.init === "function") {
                        CustomEventHandle.init(node);
                    }
                }, 0);
                return node;
            },
        },
        {
            name: "Hành động",
            key: "event-action",
            inputtype: SelectInput,
            htmlAttr: "data-event-action",
            section: advanced_section,
            data: {
                options: [], // Sẽ được cập nhật động trong onChange của event-type
            },
            sort: base_sort++,
            onChange: function (node, value, input) {
                // Khi chọn action, code sẽ lấy giá trị từ info section (event-code)
                let type = node.getAttribute("data-event-type") || "click";
                let events = {};
                try {
                    events = JSON.parse(
                        node.getAttribute("data-events") || "{}"
                    );
                } catch (e) {
                    events = {};
                }
                if (!events[type]) events[type] = {};
                events[type].action = value;
                // Lấy giá trị từ info section
                let codeInput = null;
                if (input && input.closest) {
                    let formGroup = input.closest(".form-group");
                    if (formGroup && formGroup.parentNode) {
                        codeInput = formGroup.parentNode.querySelector(
                            '[name="event-code"]'
                        );
                    }
                }
                let infoValue = codeInput ? codeInput.value : "";
                let code = "";
                if (type === "click") {
                    if (value === "goto_link") {
                        code = infoValue
                            ? `window.location.href = \"${infoValue}\";`
                            : "";
                    } else if (value === "change_color") {
                        code = infoValue
                            ? `this.style.color = \"${infoValue}\";`
                            : "";
                    } else if (value === "show_alert") {
                        code = infoValue ? `alert(\"${infoValue}\");` : "";
                    }
                } else if (type === "dblclick") {
                    if (value === "show_alert") {
                        code = infoValue ? `alert(\"${infoValue}\");` : "";
                    } else if (value === "hide_element") {
                        code = "this.style.display = 'none';";
                    }
                } else if (type === "mouseenter") {
                    if (value === "change_color") {
                        code = infoValue
                            ? `this.style.backgroundColor = \"${infoValue}\";`
                            : "";
                    } else if (value === "show_tooltip") {
                        code = infoValue
                            ? `this.title = \"${infoValue}\";`
                            : "";
                    }
                } else if (type === "mouseleave") {
                    if (value === "reset_color") {
                        code = "this.style.backgroundColor = '';";
                    }
                }
                events[type].code = code;
                node.setAttribute("data-events", JSON.stringify(events));
                // Nếu có ô nhập code, cập nhật luôn
                if (codeInput) codeInput.value = infoValue;
                return node;
            },
        },
        {
            name: "Info Section",
            key: "event-code",
            htmlAttr: "data-event-code",
            section: advanced_section,
            inputtype: TextareaInput,
            sort: base_sort++,
            onChange: function (node, value, input) {
                // Khi thay đổi info section, cập nhật code cho event hiện tại
                let type = node.getAttribute("data-event-type") || "click";
                let events = {};
                try {
                    events = JSON.parse(
                        node.getAttribute("data-events") || "{}"
                    );
                } catch (e) {
                    events = {};
                }
                if (!events[type]) events[type] = {};
                let action = events[type].action || "";
                let code = "";
                if (type === "click") {
                    if (action === "goto_link") {
                        code = value
                            ? `window.location.href = \"${value}\";`
                            : "";
                    } else if (action === "change_color") {
                        code = value
                            ? `this.style.backgroundColor = \"${value}\";`
                            : "";
                    } else if (action === "show_alert") {
                        code = value ? `alert(\"${value}\");` : "";
                    }
                } else if (type === "dblclick") {
                    if (action === "show_alert") {
                        code = value ? `alert(\"${value}\");` : "";
                    } else if (action === "hide_element") {
                        code = "this.style.display = 'none';";
                    }
                } else if (type === "mouseenter") {
                    if (action === "change_color") {
                        code = value
                            ? `this.style.backgroundColor = \"${value}\";`
                            : "";
                    } else if (action === "show_tooltip") {
                        code = value ? `this.title = \"${value}\";` : "";
                    }
                } else if (type === "mouseleave") {
                    if (action === "reset_color") {
                        code = "this.style.backgroundColor = '';";
                    }
                }
                events[type].code = code;
                node.setAttribute("data-events", JSON.stringify(events));
                return node;
            },
        },
    ],

    init: function (node) {
        // Xóa các event handler cũ nếu có
        if (node.__custom_event_types__ && node.__custom_event_handlers__) {
            node.__custom_event_types__.forEach((t, idx) => {
                node.removeEventListener(
                    t,
                    node.__custom_event_handlers__[idx]
                );
            });
        }
        node.__custom_event_types__ = [];
        node.__custom_event_handlers__ = [];
        // Đọc data-events (JSON) hoặc khởi tạo mới
        let events = {};
        try {
            events = JSON.parse(node.getAttribute("data-events") || "{}");
        } catch (e) {
            events = {};
        }
        // Lấy event-type đang chọn để hiển thị đúng panel
        let type = node.getAttribute("data-event-type");
        if (!type || !(type in EventActions)) {
            type = Object.keys(EventActions)[0];
            node.setAttribute("data-event-type", type);
        }
        // Nếu chưa có event-type này trong data-events thì khởi tạo
        if (!events[type]) events[type] = {};
        // Lấy action đã lưu cho event-type này (nếu có)
        let actions = EventActions[type] || [];
        actions = actions.map((a) =>
            typeof a === "string" ? { value: a, text: a } : a
        );
        let action =
            events[type].action || (actions[0] ? actions[0].value : "");
        if (!actions.some((a) => a.value === action)) {
            action = actions[0] ? actions[0].value : "";
        }
        events[type].action = action;
        // Nếu chưa có code, sinh code mẫu
        let code = events[type].code || "";
        if ((!code || code.trim() === "") && action) {
            let fakeInput = document.createElement("input");
            if (
                typeof CustomEventHandle.properties[2].onChange === "function"
            ) {
                CustomEventHandle.properties[2].onChange(
                    node,
                    action,
                    fakeInput
                );
            } // Cập nhật lại code vào events
            try {
                events = JSON.parse(node.getAttribute("data-events") || "{}");
            } catch (e) {
                events = {};
            }
            code = events[type].code || "";
        }
        // Gán lại data-events (cập nhật action/code nếu có thay đổi)
        node.setAttribute("data-events", JSON.stringify(events));
        // Gán event handler cho tất cả các event đã lưu
        Object.keys(events).forEach((evtType) => {
            let evtAction = events[evtType].action;
            let evtCode = events[evtType].code;
            if (evtType && evtAction && evtCode) {
                const event_handle = function (e) {
                    e.preventDefault();
                    try {
                        new Function(evtCode).call(this, e);
                    } catch (err) {
                        console.log("Error: ", err);
                    }
                };
                node.addEventListener(evtType, event_handle);
                node.__custom_event_types__.push(evtType);
                node.__custom_event_handlers__.push(event_handle);
            }
        });
    },

    applyattr: function (node, key, value) {
        node.setAttribute("data-" + key.replace(/_/g, "-"), value);
    },
};

Vvveb.Components.extend("_base", "_base", CustomEventHandle);



Vvveb.Components.add("config/bootstrap", {
    name: "Bootstrap Variables",
	beforeInit: function (node) {
		properties = [];
		let i = 0;
		let j = 0;

		let cssVars = Vvveb.ColorPaletteManager.getAllCSSVariableNames(window.FrameDocument.styleSheets/*, ":root"*/);
		
		for (type in cssVars) {
			properties.push({
				key: "cssVars" + type,
				inputtype: SectionInput,
				name:type,
				sort: base_sort++,
				data: {header:type[0].toUpperCase() + type.slice(1)},
			});
			
			for (selector in cssVars[type]) {
				
				let friendlyName = selector.replaceAll(/--bs-/g,"").replaceAll("-", " ").trim();  
				friendlyName = friendlyName[0].toUpperCase() + friendlyName.slice(1);

				let value = cssVars[type][selector];
				let input;
				
				data = {selector, type:value.type, step:"any"};
				
				if (value.type == "color") {
					input = ColorInput;
				} else if (value.type == "font") {
					input = SelectInput;
					data.options = fontList;
				} else if (value.type == "dimensions") {
					input = CssUnitInput;
				}

				i++;
				properties.push({
					name: friendlyName,
					key: "cssvar" + i,
					defaultValue: value.value,
					//index: i - 1,
					columnNode: this,
					col:(value.type == "font" || value.type == "dimensions") ? 12 : 6,
					inline:(value.type == "font" || value.type == "dimensions") ? false : true,
					section: advanced_section,
					inputtype: input,
					data: data,
					onChange: function(node, value, input) {
						
						if (this.data.type == "font") {
							let option = input.options[input.selectedIndex];
							Vvveb.FontsManager.addFont(option.dataset.provider, value, node[0]);
						}

						Vvveb.StyleManager.setStyle(":root", this.data.selector, value);
						
						return node;
					},	
				});
			}
		}
		
		this.properties = properties;
		return node;
	},
	properties: [],
});
