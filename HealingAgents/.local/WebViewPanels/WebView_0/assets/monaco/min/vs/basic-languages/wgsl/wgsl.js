/*!-----------------------------------------------------------------------------
 * Copyright (c) Microsoft Corporation. All rights reserved.
 * Version: 0.50.0(c321d0fbecb50ab8a5365fa1965476b0ae63fc87)
 * Released under the MIT license
 * https://github.com/microsoft/monaco-editor/blob/main/LICENSE.txt
 *-----------------------------------------------------------------------------*/
define("vs/basic-languages/wgsl/wgsl", ["require","require"],(require)=>{
"use strict";var moduleExports=(()=>{var s=Object.defineProperty;var m=Object.getOwnPropertyDescriptor;var l=Object.getOwnPropertyNames;var u=Object.prototype.hasOwnProperty;var p=(t,e)=>{for(var a in e)s(t,a,{get:e[a],enumerable:!0})},d=(t,e,a,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of l(e))!u.call(t,i)&&i!==a&&s(t,i,{get:()=>e[i],enumerable:!(o=m(e,i))||o.enumerable});return t};var x=t=>d(s({},"__esModule",{value:!0}),t);var F={};p(F,{conf:()=>f,language:()=>L});var f={comments:{lineComment:"//",blockComment:["/*","*/"]},brackets:[["{","}"],["[","]"],["(",")"]],autoClosingPairs:[{open:"[",close:"]"},{open:"{",close:"}"},{open:"(",close:")"}],surroundingPairs:[{open:"{",close:"}"},{open:"[",close:"]"},{open:"(",close:")"}]};function r(t){let e=[],a=t.split(/\t+|\r+|\n+| +/);for(let o=0;o<a.length;++o)a[o].length>0&&e.push(a[o]);return e}var g=r("true false"),_=r(`
			  alias
			  break
			  case
			  const
			  const_assert
			  continue
			  continuing
			  default
			  diagnostic
			  discard
			  else
			  enable
			  fn
			  for
			  if
			  let
			  loop
			  override
			  requires
			  return
			  struct
			  switch
			  var
			  while
			  `),h=r(`
			  NULL
			  Self
			  abstract
			  active
			  alignas
			  alignof
			  as
			  asm
			  asm_fragment
			  async
			  attribute
			  auto
			  await
			  become
			  binding_array
			  cast
			  catch
			  class
			  co_await
			  co_return
			  co_yield
			  coherent
			  column_major
			  common
			  compile
			  compile_fragment
			  concept
			  const_cast
			  consteval
			  constexpr
			  constinit
			  crate
			  debugger
			  decltype
			  delete
			  demote
			  demote_to_helper
			  do
			  dynamic_cast
			  enum
			  explicit
			  export
			  extends
			  extern
			  external
			  fallthrough
			  filter
			  final
			  finally
			  friend
			  from
			  fxgroup
			  get
			  goto
			  groupshared
			  highp
			  impl
			  implements
			  import
			  inline
			  instanceof
			  interface
			  layout
			  lowp
			  macro
			  macro_rules
			  match
			  mediump
			  meta
			  mod
			  module
			  move
			  mut
			  mutable
			  namespace
			  new
			  nil
			  noexcept
			  noinline
			  nointerpolation
			  noperspective
			  null
			  nullptr
			  of
			  operator
			  package
			  packoffset
			  partition
			  pass
			  patch
			  pixelfragment
			  precise
			  precision
			  premerge
			  priv
			  protected
			  pub
			  public
			  readonly
			  ref
			  regardless
			  register
			  reinterpret_cast
			  require
			  resource
			  restrict
			  self
			  set
			  shared
			  sizeof
			  smooth
			  snorm
			  static
			  static_assert
			  static_cast
			  std
			  subroutine
			  super
			  target
			  template
			  this
			  thread_local
			  throw
			  trait
			  try
			  type
			  typedef
			  typeid
			  typename
			  typeof
			  union
			  unless
			  unorm
			  unsafe
			  unsized
			  use
			  using
			  varying
			  virtual
			  volatile
			  wgsl
			  where
			  with
			  writeonly
			  yield
			  `),b=r(`
		read write read_write
		function private workgroup uniform storage
		perspective linear flat
		center centroid sample
		vertex_index instance_index position front_facing frag_depth
			local_invocation_id local_invocation_index
			global_invocation_id workgroup_id num_workgroups
			sample_index sample_mask
		rgba8unorm
		rgba8snorm
		rgba8uint
		rgba8sint
		rgba16uint
		rgba16sint
		rgba16float
		r32uint
		r32sint
		r32float
		rg32uint
		rg32sint
		rg32float
		rgba32uint
		rgba32sint
		rgba32float
		bgra8unorm
`),v=r(`
		bool
		f16
		f32
		i32
		sampler sampler_comparison
		texture_depth_2d
		texture_depth_2d_array
		texture_depth_cube
		texture_depth_cube_array
		texture_depth_multisampled_2d
		texture_external
		texture_external
		u32
		`),y=r(`
		array
		atomic
		mat2x2
		mat2x3
		mat2x4
		mat3x2
		mat3x3
		mat3x4
		mat4x2
		mat4x3
		mat4x4
		ptr
		texture_1d
		texture_2d
		texture_2d_array
		texture_3d
		texture_cube
		texture_cube_array
		texture_multisampled_2d
		texture_storage_1d
		texture_storage_2d
		texture_storage_2d_array
		texture_storage_3d
		vec2
		vec3
		vec4
		`),k=r(`
		vec2i vec3i vec4i
		vec2u vec3u vec4u
		vec2f vec3f vec4f
		vec2h vec3h vec4h
		mat2x2f mat2x3f mat2x4f
		mat3x2f mat3x3f mat3x4f
		mat4x2f mat4x3f mat4x4f
		mat2x2h mat2x3h mat2x4h
		mat3x2h mat3x3h mat3x4h
		mat4x2h mat4x3h mat4x4h
		`),w=r(`
  bitcast all any select arrayLength abs acos acosh asin asinh atan atanh atan2
  ceil clamp cos cosh countLeadingZeros countOneBits countTrailingZeros cross
  degrees determinant distance dot exp exp2 extractBits faceForward firstLeadingBit
  firstTrailingBit floor fma fract frexp inverseBits inverseSqrt ldexp length
  log log2 max min mix modf normalize pow quantizeToF16 radians reflect refract
  reverseBits round saturate sign sin sinh smoothstep sqrt step tan tanh transpose
  trunc dpdx dpdxCoarse dpdxFine dpdy dpdyCoarse dpdyFine fwidth fwidthCoarse fwidthFine
  textureDimensions textureGather textureGatherCompare textureLoad textureNumLayers
  textureNumLevels textureNumSamples textureSample textureSampleBias textureSampleCompare
  textureSampleCompareLevel textureSampleGrad textureSampleLevel textureSampleBaseClampToEdge
  textureStore atomicLoad atomicStore atomicAdd atomicSub atomicMax atomicMin
  atomicAnd atomicOr atomicXor atomicExchange atomicCompareExchangeWeak pack4x8snorm
  pack4x8unorm pack2x16snorm pack2x16unorm pack2x16float unpack4x8snorm unpack4x8unorm
  unpack2x16snorm unpack2x16unorm unpack2x16float storageBarrier workgroupBarrier
  workgroupUniformLoad
`),S=r(`
					 &
					 &&
					 ->
					 /
					 =
					 ==
					 !=
					 >
					 >=
					 <
					 <=
					 %
					 -
					 --
					 +
					 ++
					 |
					 ||
					 *
					 <<
					 >>
					 +=
					 -=
					 *=
					 /=
					 %=
					 &=
					 |=
					 ^=
					 >>=
					 <<=
					 `),C=/enable|requires|diagnostic/,c=/[_\p{XID_Start}]\p{XID_Continue}*/u,n="variable.predefined",L={tokenPostfix:".wgsl",defaultToken:"invalid",unicode:!0,atoms:g,keywords:_,reserved:h,predeclared_enums:b,predeclared_types:v,predeclared_type_generators:y,predeclared_type_aliases:k,predeclared_intrinsics:w,operators:S,symbols:/[!%&*+\-\.\/:;<=>^|_~,]+/,tokenizer:{root:[[C,"keyword","@directive"],[c,{cases:{"@atoms":n,"@keywords":"keyword","@reserved":"invalid","@predeclared_enums":n,"@predeclared_types":n,"@predeclared_type_generators":n,"@predeclared_type_aliases":n,"@predeclared_intrinsics":n,"@default":"identifier"}}],{include:"@commentOrSpace"},{include:"@numbers"},[/[{}()\[\]]/,"@brackets"],["@","annotation","@attribute"],[/@symbols/,{cases:{"@operators":"operator","@default":"delimiter"}}],[/./,"invalid"]],commentOrSpace:[[/\s+/,"white"],[/\/\*/,"comment","@blockComment"],[/\/\/.*$/,"comment"]],blockComment:[[/[^\/*]+/,"comment"],[/\/\*/,"comment","@push"],[/\*\//,"comment","@pop"],[/[\/*]/,"comment"]],attribute:[{include:"@commentOrSpace"},[/\w+/,"annotation","@pop"]],directive:[{include:"@commentOrSpace"},[/[()]/,"@brackets"],[/,/,"delimiter"],[c,"meta.content"],[/;/,"delimiter","@pop"]],numbers:[[/0[fh]/,"number.float"],[/[1-9][0-9]*[fh]/,"number.float"],[/[0-9]*\.[0-9]+([eE][+-]?[0-9]+)?[fh]?/,"number.float"],[/[0-9]+\.[0-9]*([eE][+-]?[0-9]+)?[fh]?/,"number.float"],[/[0-9]+[eE][+-]?[0-9]+[fh]?/,"number.float"],[/0[xX][0-9a-fA-F]*\.[0-9a-fA-F]+(?:[pP][+-]?[0-9]+[fh]?)?/,"number.hex"],[/0[xX][0-9a-fA-F]+\.[0-9a-fA-F]*(?:[pP][+-]?[0-9]+[fh]?)?/,"number.hex"],[/0[xX][0-9a-fA-F]+[pP][+-]?[0-9]+[fh]?/,"number.hex"],[/0[xX][0-9a-fA-F]+[iu]?/,"number.hex"],[/[1-9][0-9]*[iu]?/,"number"],[/0[iu]?/,"number"]]}};return x(F);})();
return moduleExports;
});

// SIG // Begin signature block
// SIG // MIIu3AYJKoZIhvcNAQcCoIIuzTCCLskCAQExDzANBglg
// SIG // hkgBZQMEAgEFADB3BgorBgEEAYI3AgEEoGkwZzAyBgor
// SIG // BgEEAYI3AgEeMCQCAQEEEBDgyQbOONQRoqMAEEvTUJAC
// SIG // AQACAQACAQACAQACAQAwMTANBglghkgBZQMEAgEFAAQg
// SIG // ZPEeHgX2DO+Ku0uRDIHJVgahw5eedqmEVpcAcwb26eGg
// SIG // ghOlMIIFkDCCA3igAwIBAgIQBZsbV56OITLiOQe9p3d1
// SIG // XDANBgkqhkiG9w0BAQwFADBiMQswCQYDVQQGEwJVUzEV
// SIG // MBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3
// SIG // d3cuZGlnaWNlcnQuY29tMSEwHwYDVQQDExhEaWdpQ2Vy
// SIG // dCBUcnVzdGVkIFJvb3QgRzQwHhcNMTMwODAxMTIwMDAw
// SIG // WhcNMzgwMTE1MTIwMDAwWjBiMQswCQYDVQQGEwJVUzEV
// SIG // MBMGA1UEChMMRGlnaUNlcnQgSW5jMRkwFwYDVQQLExB3
// SIG // d3cuZGlnaWNlcnQuY29tMSEwHwYDVQQDExhEaWdpQ2Vy
// SIG // dCBUcnVzdGVkIFJvb3QgRzQwggIiMA0GCSqGSIb3DQEB
// SIG // AQUAA4ICDwAwggIKAoICAQC/5pBzaN675F1KPDAiMGkz
// SIG // 7MKnJS7JIT3yithZwuEppz1Yq3aaza57G4QNxDAf8xuk
// SIG // OBbrVsaXbR2rsnnyyhHS5F/WBTxSD1Ifxp4VpX6+n6lX
// SIG // FllVcq9ok3DCsrp1mWpzMpTREEQQLt+C8weE5nQ7bXHi
// SIG // LQwb7iDVySAdYyktzuxeTsiT+CFhmzTrBcZe7FsavOvJ
// SIG // z82sNEBfsXpm7nfISKhmV1efVFiODCu3T6cw2Vbuyntd
// SIG // 463JT17lNecxy9qTXtyOj4DatpGYQJB5w3jHtrHEtWoY
// SIG // OAMQjdjUN6QuBX2I9YI+EJFwq1WCQTLX2wRzKm6RAXwh
// SIG // TNS8rhsDdV14Ztk6MUSaM0C/CNdaSaTC5qmgZ92kJ7yh
// SIG // Tzm1EVgX9yRcRo9k98FpiHaYdj1ZXUJ2h4mXaXpI8OCi
// SIG // EhtmmnTK3kse5w5jrubU75KSOp493ADkRSWJtppEGSt+
// SIG // wJS00mFt6zPZxd9LBADMfRyVw4/3IbKyEbe7f/LVjHAs
// SIG // QWCqsWMYRJUadmJ+9oCw++hkpjPRiQfhvbfmQ6QYuKZ3
// SIG // AeEPlAwhHbJUKSWJbOUOUlFHdL4mrLZBdd56rF+NP8m8
// SIG // 00ERElvlEFDrMcXKchYiCd98THU/Y+whX8QgUWtvsauG
// SIG // i0/C1kVfnSD8oR7FwI+isX4KJpn15GkvmB0t9dmpsh3l
// SIG // GwIDAQABo0IwQDAPBgNVHRMBAf8EBTADAQH/MA4GA1Ud
// SIG // DwEB/wQEAwIBhjAdBgNVHQ4EFgQU7NfjgtJxXWRM3y5n
// SIG // P+e6mK4cD08wDQYJKoZIhvcNAQEMBQADggIBALth2X2p
// SIG // bL4XxJEbw6GiAI3jZGgPVs93rnD5/ZpKmbnJeFwMDF/k
// SIG // 5hQpVgs2SV1EY+CtnJYYZhsjDT156W1r1lT40jzBQ0Cu
// SIG // HVD1UvyQO7uYmWlrx8GnqGikJ9yd+SeuMIW59mdNOj6P
// SIG // WTkiU0TryF0Dyu1Qen1iIQqAyHNm0aAFYF/opbSnr6j3
// SIG // bTWcfFqK1qI4mfN4i/RN0iAL3gTujJtHgXINwBQy7zBZ
// SIG // Lq7gcfJW5GqXb5JQbZaNaHqasjYUegbyJLkJEVDXCLG4
// SIG // iXqEI2FCKeWjzaIgQdfRnGTZ6iahixTXTBmyUEFxPT9N
// SIG // cCOGDErcgdLMMpSEDQgJlxxPwO5rIHQw0uA5NBCFIRUB
// SIG // COhVMt5xSdkoF1BN5r5N0XWs0Mr7QbhDparTwwVETyw2
// SIG // m+L64kW4I1NsBm9nVX9GtUw/bihaeSbSpKhil9Ie4u1K
// SIG // i7wb/UdKDd9nZn6yW0HQO+T0O/QEY+nvwlQAUaCKKsnO
// SIG // eMzV6ocEGLPOr0mIr/OSmbaz5mEP0oUA51Aa5BuVnRmh
// SIG // uZyxm7EAHu/QD09CbMkKvO5D+jpxpchNJqU1/YldvIVi
// SIG // HTLSoCtU7ZpXwdv6EM8Zt4tKG48BtieVU+i2iW1bvGjU
// SIG // I+iLUaJW+fCmgKDWHrO8Dw9TdSmq6hN35N6MgSGtBxBH
// SIG // Ea2HPQfRdbzP82Z+MIIGsDCCBJigAwIBAgIQCK1AsmDS
// SIG // nEyfXs2pvZOu2TANBgkqhkiG9w0BAQwFADBiMQswCQYD
// SIG // VQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQgSW5jMRkw
// SIG // FwYDVQQLExB3d3cuZGlnaWNlcnQuY29tMSEwHwYDVQQD
// SIG // ExhEaWdpQ2VydCBUcnVzdGVkIFJvb3QgRzQwHhcNMjEw
// SIG // NDI5MDAwMDAwWhcNMzYwNDI4MjM1OTU5WjBpMQswCQYD
// SIG // VQQGEwJVUzEXMBUGA1UEChMORGlnaUNlcnQsIEluYy4x
// SIG // QTA/BgNVBAMTOERpZ2lDZXJ0IFRydXN0ZWQgRzQgQ29k
// SIG // ZSBTaWduaW5nIFJTQTQwOTYgU0hBMzg0IDIwMjEgQ0Ex
// SIG // MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA
// SIG // 1bQvQtAorXi3XdU5WRuxiEL1M4zrPYGXcMW7xIUmMJ+k
// SIG // jmjYXPXrNCQH4UtP03hD9BfXHtr50tVnGlJPDqFX/IiZ
// SIG // wZHMgQM+TXAkZLON4gh9NH1MgFcSa0OamfLFOx/y78tH
// SIG // WhOmTLMBICXzENOLsvsI8IrgnQnAZaf6mIBJNYc9URno
// SIG // kCF4RS6hnyzhGMIazMXuk0lwQjKP+8bqHPNlaJGiTUyC
// SIG // EUhSaN4QvRRXXegYE2XFf7JPhSxIpFaENdb5LpyqABXR
// SIG // N/4aBpTCfMjqGzLmysL0p6MDDnSlrzm2q2AS4+jWufcx
// SIG // 4dyt5Big2MEjR0ezoQ9uo6ttmAaDG7dqZy3SvUQakhCB
// SIG // j7A7CdfHmzJawv9qYFSLScGT7eG0XOBv6yb5jNWy+TgQ
// SIG // 5urOkfW+0/tvk2E0XLyTRSiDNipmKF+wc86LJiUGsoPU
// SIG // XPYVGUztYuBeM/Lo6OwKp7ADK5GyNnm+960IHnWmZcy7
// SIG // 40hQ83eRGv7bUKJGyGFYmPV8AhY8gyitOYbs1LcNU9D4
// SIG // R+Z1MI3sMJN2FKZbS110YU0/EpF23r9Yy3IQKUHw1cVt
// SIG // JnZoEUETWJrcJisB9IlNWdt4z4FKPkBHX8mBUHOFECMh
// SIG // WWCKZFTBzCEa6DgZfGYczXg4RTCZT/9jT0y7qg0IU0F8
// SIG // WD1Hs/q27IwyCQLMbDwMVhECAwEAAaOCAVkwggFVMBIG
// SIG // A1UdEwEB/wQIMAYBAf8CAQAwHQYDVR0OBBYEFGg34Ou2
// SIG // O/hfEYb7/mF7CIhl9E5CMB8GA1UdIwQYMBaAFOzX44LS
// SIG // cV1kTN8uZz/nupiuHA9PMA4GA1UdDwEB/wQEAwIBhjAT
// SIG // BgNVHSUEDDAKBggrBgEFBQcDAzB3BggrBgEFBQcBAQRr
// SIG // MGkwJAYIKwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2lj
// SIG // ZXJ0LmNvbTBBBggrBgEFBQcwAoY1aHR0cDovL2NhY2Vy
// SIG // dHMuZGlnaWNlcnQuY29tL0RpZ2lDZXJ0VHJ1c3RlZFJv
// SIG // b3RHNC5jcnQwQwYDVR0fBDwwOjA4oDagNIYyaHR0cDov
// SIG // L2NybDMuZGlnaWNlcnQuY29tL0RpZ2lDZXJ0VHJ1c3Rl
// SIG // ZFJvb3RHNC5jcmwwHAYDVR0gBBUwEzAHBgVngQwBAzAI
// SIG // BgZngQwBBAEwDQYJKoZIhvcNAQEMBQADggIBADojRD2N
// SIG // CHbuj7w6mdNW4AIapfhINPMstuZ0ZveUcrEAyq9sMCcT
// SIG // Ep6QRJ9L/Z6jfCbVN7w6XUhtldU/SfQnuxaBRVD9nL22
// SIG // heB2fjdxyyL3WqqQz/WTauPrINHVUHmImoqKwba9oUgY
// SIG // ftzYgBoRGRjNYZmBVvbJ43bnxOQbX0P4PpT/djk9ntSZ
// SIG // z0rdKOtfJqGVWEjVGv7XJz/9kNF2ht0csGBc8w2o7uCJ
// SIG // ob054ThO2m67Np375SFTWsPK6Wrxoj7bQ7gzyE84FJKZ
// SIG // 9d3OVG3ZXQIUH0AzfAPilbLCIXVzUstG2MQ0HKKlS43N
// SIG // b3Y3LIU/Gs4m6Ri+kAewQ3+ViCCCcPDMyu/9KTVcH4k4
// SIG // Vfc3iosJocsL6TEa/y4ZXDlx4b6cpwoG1iZnt5LmTl/e
// SIG // eqxJzy6kdJKt2zyknIYf48FWGysj/4+16oh7cGvmoLr9
// SIG // Oj9FpsToFpFSi0HASIRLlk2rREDjjfAVKM7t8RhWByov
// SIG // EMQMCGQ8M4+uKIw8y4+ICw2/O/TOHnuO77Xry7fwdxPm
// SIG // 5yg/rBKupS8ibEH5glwVZsxsDsrFhsP2JjMMB0ug0wcC
// SIG // ampAMEhLNKhRILutG4UI4lkNbcoFUCvqShyepf2gpx8G
// SIG // dOfy1lKQ/a+FSCH5Vzu0nAPthkX0tGFuv2jiJmCG6siv
// SIG // qf6UHedjGzqGVnhOMIIHWTCCBUGgAwIBAgIQB5eGDQXV
// SIG // S3hVxSTqlNvH9zANBgkqhkiG9w0BAQsFADBpMQswCQYD
// SIG // VQQGEwJVUzEXMBUGA1UEChMORGlnaUNlcnQsIEluYy4x
// SIG // QTA/BgNVBAMTOERpZ2lDZXJ0IFRydXN0ZWQgRzQgQ29k
// SIG // ZSBTaWduaW5nIFJTQTQwOTYgU0hBMzg0IDIwMjEgQ0Ex
// SIG // MB4XDTI0MTIxODAwMDAwMFoXDTI3MTIxNzIzNTk1OVow
// SIG // YTELMAkGA1UEBhMCVVMxETAPBgNVBAgTCE5ldyBZb3Jr
// SIG // MREwDwYDVQQHEwhOZXcgWW9yazEVMBMGA1UEChMMVWlQ
// SIG // YXRoLCBJbmMuMRUwEwYDVQQDEwxVaVBhdGgsIEluYy4w
// SIG // ggIiMA0GCSqGSIb3DQEBAQUAA4ICDwAwggIKAoICAQC6
// SIG // iyZw2pq0ta6uTVZLMQZLa7YGlMcFpXfvPx/hWDdXgm5L
// SIG // SnkPQW5naecKw3FnqrZOZ72VM/UnwRey/EI95ZQpKzku
// SIG // 8mr7SJahc+nw36bDLhWWktMQW7X4afkl5gF4pjI2c2Jx
// SIG // /uXHxyu9Sz54JpYecCBQ6J6Ql9lagnUDUJzs8/HVTueg
// SIG // v8rg7SOF1my0yeS1tqmHwLHMZWxXUr7ZRjKh68Z4utJl
// SIG // saUH56p8xyxO9X5KYaXKa7vI6XGhu98nxZ22LVUOCXfK
// SIG // i67kImIvOLvUaAcaA4wvBPORqEp63XXY+4DeaFhgd1r7
// SIG // OhtygrqZrvhoQSB3nJeJs5X8QuVX8RaJBwTYZ0ppYE0s
// SIG // 46E1X+OEmvhweykuPqlErJM7tqditN3zgQ1dhyV4GeBe
// SIG // V+GTqw7vHktf3UvztojjxOOqg4LvNexb9xjbZFt1bxZF
// SIG // Vxk3/GFfzFQUBPcZvYwJcYBDBPAOljzp5gg2ziTi5hN/
// SIG // X3VYvDCuvArEa/vk5PjsU9wRvLcxlu6K650V2Ckov7av
// SIG // ntECaeVBHOFMHmE4rgBHJaARPy7ZoqdTXHXOW8MH9bBZ
// SIG // +t8jO3TWdL5y3i56UotC18p2it1IxeTUeb5JU1/dCSYr
// SIG // 0slTr1Qdvckm/sZoSClloMm+xWZ6EdpMpmaVR6O9Vc8D
// SIG // x0niJvAaAadosq381dRWfQIDAQABo4ICAzCCAf8wHwYD
// SIG // VR0jBBgwFoAUaDfg67Y7+F8Rhvv+YXsIiGX0TkIwHQYD
// SIG // VR0OBBYEFDfhmuxq+czrN/vlec+H+OUe2kyWMD4GA1Ud
// SIG // IAQ3MDUwMwYGZ4EMAQQBMCkwJwYIKwYBBQUHAgEWG2h0
// SIG // dHA6Ly93d3cuZGlnaWNlcnQuY29tL0NQUzAOBgNVHQ8B
// SIG // Af8EBAMCB4AwEwYDVR0lBAwwCgYIKwYBBQUHAwMwgbUG
// SIG // A1UdHwSBrTCBqjBToFGgT4ZNaHR0cDovL2NybDMuZGln
// SIG // aWNlcnQuY29tL0RpZ2lDZXJ0VHJ1c3RlZEc0Q29kZVNp
// SIG // Z25pbmdSU0E0MDk2U0hBMzg0MjAyMUNBMS5jcmwwU6BR
// SIG // oE+GTWh0dHA6Ly9jcmw0LmRpZ2ljZXJ0LmNvbS9EaWdp
// SIG // Q2VydFRydXN0ZWRHNENvZGVTaWduaW5nUlNBNDA5NlNI
// SIG // QTM4NDIwMjFDQTEuY3JsMIGUBggrBgEFBQcBAQSBhzCB
// SIG // hDAkBggrBgEFBQcwAYYYaHR0cDovL29jc3AuZGlnaWNl
// SIG // cnQuY29tMFwGCCsGAQUFBzAChlBodHRwOi8vY2FjZXJ0
// SIG // cy5kaWdpY2VydC5jb20vRGlnaUNlcnRUcnVzdGVkRzRD
// SIG // b2RlU2lnbmluZ1JTQTQwOTZTSEEzODQyMDIxQ0ExLmNy
// SIG // dDAJBgNVHRMEAjAAMA0GCSqGSIb3DQEBCwUAA4ICAQA5
// SIG // JvRI8UwWdR5ZuCdfciUBAHl9gD32pBSApKhjIf4ctaPV
// SIG // JfhjuKWVlcEoxHntEKevtb3TQQyHMFpw5lpv1aYJ0bOa
// SIG // DIrH8800z29u6zYLaFYcp1fXv/Xr0tvHP2Zt2/9TiSAL
// SIG // /8pm3KHx7Eos9SmmZUSxY3ZH0xZO9QInl8jdrG+aToYB
// SIG // JG9ZgJ6/WeMPxqhfjzDe3HhGbp7kRv0a9pFAYdfS+4/h
// SIG // OqKarKzcSirYgGSN+TOuwQRnYqepwI1S5XXruYWYQS3E
// SIG // d7tlF8XOJdn59AbEBDqtnJgS6HzVwYRPC9/gLYXY36QQ
// SIG // YFX965ZyLF7prjBlF6GGqq7oFZL1QWFfV/grbpcSJmXR
// SIG // ZhrVuA+3rAAg3eeav4k6d4nkqSVF5H1pTs7pO99jP7hK
// SIG // 4mpzyLCWAvxNJl/OZH2LB/Nr6RVO89yIr3f4bHG9c3sE
// SIG // RMLG4QQ7l0YIjhCicnczh2a0pHJzC465Xijx17xlySvG
// SIG // N9CUGagIyWvt06lzFfpcONvqjfWUpPL/FZT9704VbjkZ
// SIG // VMvyvJtucKF/gUUcbFSWLeibZP5fGRaUGoq/1rRmiQ2w
// SIG // H7g3e2BUHHtgUTF41kTubZebj0kxZXS+B7HcY5t3aJVB
// SIG // 3lrWKtQmzgIGIb6xCWImd+5fpLpNc6+e8NO/RI9ZRiX5
// SIG // 2vIoCuMBbLS2IxjQMEQxzDGCGo8wghqLAgEBMH0waTEL
// SIG // MAkGA1UEBhMCVVMxFzAVBgNVBAoTDkRpZ2lDZXJ0LCBJ
// SIG // bmMuMUEwPwYDVQQDEzhEaWdpQ2VydCBUcnVzdGVkIEc0
// SIG // IENvZGUgU2lnbmluZyBSU0E0MDk2IFNIQTM4NCAyMDIx
// SIG // IENBMQIQB5eGDQXVS3hVxSTqlNvH9zANBglghkgBZQME
// SIG // AgEFAKCBpjAZBgkqhkiG9w0BCQMxDAYKKwYBBAGCNwIB
// SIG // BDAcBgorBgEEAYI3AgELMQ4wDAYKKwYBBAGCNwIBFTAv
// SIG // BgkqhkiG9w0BCQQxIgQgcB55PVNjnexrzKJseqwQagP/
// SIG // z8Fa3IykKQZg33VLhl0wOgYKKwYBBAGCNwIBDDEsMCqg
// SIG // DoAMAHUAaQBwAGEAdABooRiAFmh0dHBzOi8vd3d3LnVp
// SIG // cGF0aC5jb20wDQYJKoZIhvcNAQEBBQAEggIAszJ1awqY
// SIG // PuJWrlhZjGJ/rzeSLAEmSdYiisLid3blLEpIVbRwhpZR
// SIG // 339ZHNF4dIpdSnIoKFtvXMA5ttZF3QXLzYDfNG7VZHF2
// SIG // 1e73miBSsUUNauL2iQqWy7x2ddzepeUf21dY959bGP5p
// SIG // S/nRbD6dh07c3YcO4fmJAGI7xvaeRmBMCO1DniEusH+g
// SIG // TNHUfsUsLA6AzX5ERmRqlGIYSUA3sV9U24A2n0UDqFGs
// SIG // 5ahK3yiyi3Rt9nKRuqFEIdAbSdDraCauxSJRcdJG5+Gs
// SIG // +QjIdaz0AYCCtzAVoCF+30DN8m3lnebW5yMjZYdOT+Cc
// SIG // 3vMqIhKfQ/aRkPhMCTeW4o2kKvNsR7Mw2obfHXHSNnok
// SIG // +MtBH6z9xE1aXebNQg0G4JHaBrynz6R/sEu9nxLnmyeR
// SIG // 1X7/qrUzMFICChoY7gB+CQ2r7hNLEYYXoK77Sk/JHnGd
// SIG // YFmlOqgPDVdUmLt5Ap+OurnpflkIOce3+8EBeaGydrDE
// SIG // J7LhYh2HNHwiZg18bcXLowmxypjYoYru2GcI/1DmRxe5
// SIG // 8/4TNWiLHhkpR9YJRWd0TBvSZ8aPMY8VrC6fvnq45gEo
// SIG // AXmIFysLf7kzvkt2NOsLRxrSIki5HECsA6x+W9ikDzbC
// SIG // Xlk+hnHNPfQeEwW7TxdiuiUfBTw+Te7H5ptlZFfTMPeP
// SIG // l78nzQZAl1Xq1imhghc6MIIXNgYKKwYBBAGCNwMDATGC
// SIG // FyYwghciBgkqhkiG9w0BBwKgghcTMIIXDwIBAzEPMA0G
// SIG // CWCGSAFlAwQCAQUAMHgGCyqGSIb3DQEJEAEEoGkEZzBl
// SIG // AgEBBglghkgBhv1sBwEwMTANBglghkgBZQMEAgEFAAQg
// SIG // MxLz5K1nif9aXbgS1vaVjNVYtaoMcvm0rxBy7eIMsFQC
// SIG // EQCVX2CveTd2WaXgB3ItOohiGA8yMDI1MDEyMjIwMDgy
// SIG // OFqgghMDMIIGvDCCBKSgAwIBAgIQC65mvFq6f5WHxvnp
// SIG // BOMzBDANBgkqhkiG9w0BAQsFADBjMQswCQYDVQQGEwJV
// SIG // UzEXMBUGA1UEChMORGlnaUNlcnQsIEluYy4xOzA5BgNV
// SIG // BAMTMkRpZ2lDZXJ0IFRydXN0ZWQgRzQgUlNBNDA5NiBT
// SIG // SEEyNTYgVGltZVN0YW1waW5nIENBMB4XDTI0MDkyNjAw
// SIG // MDAwMFoXDTM1MTEyNTIzNTk1OVowQjELMAkGA1UEBhMC
// SIG // VVMxETAPBgNVBAoTCERpZ2lDZXJ0MSAwHgYDVQQDExdE
// SIG // aWdpQ2VydCBUaW1lc3RhbXAgMjAyNDCCAiIwDQYJKoZI
// SIG // hvcNAQEBBQADggIPADCCAgoCggIBAL5qc5/2lSGrljC6
// SIG // W23mWaO16P2RHxjEiDtqmeOlwf0KMCBDEr4IxHRGd7+L
// SIG // 660x5XltSVhhK64zi9CeC9B6lUdXM0s71EOcRe8+CEJp
// SIG // +3R2O8oo76EO7o5tLuslxdr9Qq82aKcpA9O//X6QE+Ac
// SIG // aU/byaCagLD/GLoUb35SfWHh43rOH3bpLEx7pZ7avVnp
// SIG // UVmPvkxT8c2a2yC0WMp8hMu60tZR0ChaV76Nhnj37DEY
// SIG // TX9ReNZ8hIOYe4jl7/r419CvEYVIrH6sN00yx49boUuu
// SIG // mF9i2T8UuKGn9966fR5X6kgXj3o5WHhHVO+NBikDO0ml
// SIG // Uh902wS/Eeh8F/UFaRp1z5SnROHwSJ+QQRZ1fisD8UTV
// SIG // DSupWJNstVkiqLq+ISTdEjJKGjVfIcsgA4l9cbk8Smlz
// SIG // ddh4EfvFrpVNnes4c16Jidj5XiPVdsn5n10jxmGpxoMc
// SIG // 6iPkoaDhi6JjHd5ibfdp5uzIXp4P0wXkgNs+CO/CacBq
// SIG // U0R4k+8h6gYldp4FCMgrXdKWfM4N0u25OEAuEa3Jyidx
// SIG // W48jwBqIJqImd93NRxvd1aepSeNeREXAu2xUDEW8aqzF
// SIG // QDYmr9ZONuc2MhTMizchNULpUEoA6Vva7b1XCB+1rxvb
// SIG // KmLqfY/M/SdV6mwWTyeVy5Z/JkvMFpnQy5wR14GJcv6d
// SIG // Q4aEKOX5AgMBAAGjggGLMIIBhzAOBgNVHQ8BAf8EBAMC
// SIG // B4AwDAYDVR0TAQH/BAIwADAWBgNVHSUBAf8EDDAKBggr
// SIG // BgEFBQcDCDAgBgNVHSAEGTAXMAgGBmeBDAEEAjALBglg
// SIG // hkgBhv1sBwEwHwYDVR0jBBgwFoAUuhbZbU2FL3Mpdpov
// SIG // dYxqII+eyG8wHQYDVR0OBBYEFJ9XLAN3DigVkGalY17u
// SIG // T5IfdqBbMFoGA1UdHwRTMFEwT6BNoEuGSWh0dHA6Ly9j
// SIG // cmwzLmRpZ2ljZXJ0LmNvbS9EaWdpQ2VydFRydXN0ZWRH
// SIG // NFJTQTQwOTZTSEEyNTZUaW1lU3RhbXBpbmdDQS5jcmww
// SIG // gZAGCCsGAQUFBwEBBIGDMIGAMCQGCCsGAQUFBzABhhho
// SIG // dHRwOi8vb2NzcC5kaWdpY2VydC5jb20wWAYIKwYBBQUH
// SIG // MAKGTGh0dHA6Ly9jYWNlcnRzLmRpZ2ljZXJ0LmNvbS9E
// SIG // aWdpQ2VydFRydXN0ZWRHNFJTQTQwOTZTSEEyNTZUaW1l
// SIG // U3RhbXBpbmdDQS5jcnQwDQYJKoZIhvcNAQELBQADggIB
// SIG // AD2tHh92mVvjOIQSR9lDkfYR25tOCB3RKE/P09x7gUsm
// SIG // Xqt40ouRl3lj+8QioVYq3igpwrPvBmZdrlWBb0HvqT00
// SIG // nFSXgmUrDKNSQqGTdpjHsPy+LaalTW0qVjvUBhcHzBMu
// SIG // tB6HzeledbDCzFzUy34VarPnvIWrqVogK0qM8gJhh/+q
// SIG // DEAIdO/KkYesLyTVOoJ4eTq7gj9UFAL1UruJKlTnCVaM
// SIG // 2UeUUW/8z3fvjxhN6hdT98Vr2FYlCS7Mbb4Hv5swO+aA
// SIG // XxWUm3WpByXtgVQxiBlTVYzqfLDbe9PpBKDBfk+rabTF
// SIG // DZXoUke7zPgtd7/fvWTlCs30VAGEsshJmLbJ6ZbQ/xll
// SIG // /HjO9JbNVekBv2Tgem+mLptR7yIrpaidRJXrI+UzB6vA
// SIG // lk/8a1u7cIqV0yef4uaZFORNekUgQHTqddmsPCEIYQP7
// SIG // xGxZBIhdmm4bhYsVA6G2WgNFYagLDBzpmk9104WQzYuV
// SIG // NsxyoVLObhx3RugaEGru+SojW4dHPoWrUhftNpFC5H7Q
// SIG // EY7MhKRyrBe7ucykW7eaCuWBsBb4HOKRFVDcrZgdwaSI
// SIG // qMDiCLg4D+TPVgKx2EgEdeoHNHT9l3ZDBD+XgbF+23/z
// SIG // BjeCtxz+dL/9NWR6P2eZRi7zcEO1xwcdcqJsyz/JceEN
// SIG // c2Sg8h3KeFUCS7tpFk7CrDqkMIIGrjCCBJagAwIBAgIQ
// SIG // BzY3tyRUfNhHrP0oZipeWzANBgkqhkiG9w0BAQsFADBi
// SIG // MQswCQYDVQQGEwJVUzEVMBMGA1UEChMMRGlnaUNlcnQg
// SIG // SW5jMRkwFwYDVQQLExB3d3cuZGlnaWNlcnQuY29tMSEw
// SIG // HwYDVQQDExhEaWdpQ2VydCBUcnVzdGVkIFJvb3QgRzQw
// SIG // HhcNMjIwMzIzMDAwMDAwWhcNMzcwMzIyMjM1OTU5WjBj
// SIG // MQswCQYDVQQGEwJVUzEXMBUGA1UEChMORGlnaUNlcnQs
// SIG // IEluYy4xOzA5BgNVBAMTMkRpZ2lDZXJ0IFRydXN0ZWQg
// SIG // RzQgUlNBNDA5NiBTSEEyNTYgVGltZVN0YW1waW5nIENB
// SIG // MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA
// SIG // xoY1BkmzwT1ySVFVxyUDxPKRN6mXUaHW0oPRnkyibaCw
// SIG // zIP5WvYRoUQVQl+kiPNo+n3znIkLf50fng8zH1ATCyZz
// SIG // lm34V6gCff1DtITaEfFzsbPuK4CEiiIY3+vaPcQXf6sZ
// SIG // Kz5C3GeO6lE98NZW1OcoLevTsbV15x8GZY2UKdPZ7Gnf
// SIG // 2ZCHRgB720RBidx8ald68Dd5n12sy+iEZLRS8nZH92GD
// SIG // Gd1ftFQLIWhuNyG7QKxfst5Kfc71ORJn7w6lY2zkpsUd
// SIG // zTYNXNXmG6jBZHRAp8ByxbpOH7G1WE15/tePc5OsLDni
// SIG // pUjW8LAxE6lXKZYnLvWHpo9OdhVVJnCYJn+gGkcgQ+ND
// SIG // Y4B7dW4nJZCYOjgRs/b2nuY7W+yB3iIU2YIqx5K/oN7j
// SIG // PqJz+ucfWmyU8lKVEStYdEAoq3NDzt9KoRxrOMUp88qq
// SIG // lnNCaJ+2RrOdOqPVA+C/8KI8ykLcGEh/FDTP0kyr75s9
// SIG // /g64ZCr6dSgkQe1CvwWcZklSUPRR8zZJTYsg0ixXNXkr
// SIG // qPNFYLwjjVj33GHek/45wPmyMKVM1+mYSlg+0wOI/rOP
// SIG // 015LdhJRk8mMDDtbiiKowSYI+RQQEgN9XyO7ZONj4Kbh
// SIG // PvbCdLI/Hgl27KtdRnXiYKNYCQEoAA6EVO7O6V3IXjAS
// SIG // vUaetdN2udIOa5kM0jO0zbECAwEAAaOCAV0wggFZMBIG
// SIG // A1UdEwEB/wQIMAYBAf8CAQAwHQYDVR0OBBYEFLoW2W1N
// SIG // hS9zKXaaL3WMaiCPnshvMB8GA1UdIwQYMBaAFOzX44LS
// SIG // cV1kTN8uZz/nupiuHA9PMA4GA1UdDwEB/wQEAwIBhjAT
// SIG // BgNVHSUEDDAKBggrBgEFBQcDCDB3BggrBgEFBQcBAQRr
// SIG // MGkwJAYIKwYBBQUHMAGGGGh0dHA6Ly9vY3NwLmRpZ2lj
// SIG // ZXJ0LmNvbTBBBggrBgEFBQcwAoY1aHR0cDovL2NhY2Vy
// SIG // dHMuZGlnaWNlcnQuY29tL0RpZ2lDZXJ0VHJ1c3RlZFJv
// SIG // b3RHNC5jcnQwQwYDVR0fBDwwOjA4oDagNIYyaHR0cDov
// SIG // L2NybDMuZGlnaWNlcnQuY29tL0RpZ2lDZXJ0VHJ1c3Rl
// SIG // ZFJvb3RHNC5jcmwwIAYDVR0gBBkwFzAIBgZngQwBBAIw
// SIG // CwYJYIZIAYb9bAcBMA0GCSqGSIb3DQEBCwUAA4ICAQB9
// SIG // WY7Ak7ZvmKlEIgF+ZtbYIULhsBguEE0TzzBTzr8Y+8dQ
// SIG // XeJLKftwig2qKWn8acHPHQfpPmDI2AvlXFvXbYf6hCAl
// SIG // NDFnzbYSlm/EUExiHQwIgqgWvalWzxVzjQEiJc6VaT9H
// SIG // d/tydBTX/6tPiix6q4XNQ1/tYLaqT5Fmniye4Iqs5f2M
// SIG // vGQmh2ySvZ180HAKfO+ovHVPulr3qRCyXen/KFSJ8NWK
// SIG // cXZl2szwcqMj+sAngkSumScbqyQeJsG33irr9p6xeZmB
// SIG // o1aGqwpFyd/EjaDnmPv7pp1yr8THwcFqcdnGE4AJxLaf
// SIG // zYeHJLtPo0m5d2aR8XKc6UsCUqc3fpNTrDsdCEkPlM05
// SIG // et3/JWOZJyw9P2un8WbDQc1PtkCbISFA0LcTJM3cHXg6
// SIG // 5J6t5TRxktcma+Q4c6umAU+9Pzt4rUyt+8SVe+0KXzM5
// SIG // h0F4ejjpnOHdI/0dKNPH+ejxmF/7K9h+8kaddSweJywm
// SIG // 228Vex4Ziza4k9Tm8heZWcpw8De/mADfIBZPJ/tgZxah
// SIG // ZrrdVcA6KYawmKAr7ZVBtzrVFZgxtGIJDwq9gdkT/r+k
// SIG // 0fNX2bwE+oLeMt8EifAAzV3C+dAjfwAL5HYCJtnwZXZC
// SIG // pimHCUcr5n8apIUP/JiW9lVUKx+A+sDyDivl1vupL0QV
// SIG // SucTDh3bNzgaoSv27dZ8/DCCBY0wggR1oAMCAQICEA6b
// SIG // GI750C3n79tQ4ghAGFowDQYJKoZIhvcNAQEMBQAwZTEL
// SIG // MAkGA1UEBhMCVVMxFTATBgNVBAoTDERpZ2lDZXJ0IElu
// SIG // YzEZMBcGA1UECxMQd3d3LmRpZ2ljZXJ0LmNvbTEkMCIG
// SIG // A1UEAxMbRGlnaUNlcnQgQXNzdXJlZCBJRCBSb290IENB
// SIG // MB4XDTIyMDgwMTAwMDAwMFoXDTMxMTEwOTIzNTk1OVow
// SIG // YjELMAkGA1UEBhMCVVMxFTATBgNVBAoTDERpZ2lDZXJ0
// SIG // IEluYzEZMBcGA1UECxMQd3d3LmRpZ2ljZXJ0LmNvbTEh
// SIG // MB8GA1UEAxMYRGlnaUNlcnQgVHJ1c3RlZCBSb290IEc0
// SIG // MIICIjANBgkqhkiG9w0BAQEFAAOCAg8AMIICCgKCAgEA
// SIG // v+aQc2jeu+RdSjwwIjBpM+zCpyUuySE98orYWcLhKac9
// SIG // WKt2ms2uexuEDcQwH/MbpDgW61bGl20dq7J58soR0uRf
// SIG // 1gU8Ug9SH8aeFaV+vp+pVxZZVXKvaJNwwrK6dZlqczKU
// SIG // 0RBEEC7fgvMHhOZ0O21x4i0MG+4g1ckgHWMpLc7sXk7I
// SIG // k/ghYZs06wXGXuxbGrzryc/NrDRAX7F6Zu53yEioZldX
// SIG // n1RYjgwrt0+nMNlW7sp7XeOtyU9e5TXnMcvak17cjo+A
// SIG // 2raRmECQecN4x7axxLVqGDgDEI3Y1DekLgV9iPWCPhCR
// SIG // cKtVgkEy19sEcypukQF8IUzUvK4bA3VdeGbZOjFEmjNA
// SIG // vwjXWkmkwuapoGfdpCe8oU85tRFYF/ckXEaPZPfBaYh2
// SIG // mHY9WV1CdoeJl2l6SPDgohIbZpp0yt5LHucOY67m1O+S
// SIG // kjqePdwA5EUlibaaRBkrfsCUtNJhbesz2cXfSwQAzH0c
// SIG // lcOP9yGyshG3u3/y1YxwLEFgqrFjGESVGnZifvaAsPvo
// SIG // ZKYz0YkH4b235kOkGLimdwHhD5QMIR2yVCkliWzlDlJR
// SIG // R3S+Jqy2QXXeeqxfjT/JvNNBERJb5RBQ6zHFynIWIgnf
// SIG // fEx1P2PsIV/EIFFrb7GrhotPwtZFX50g/KEexcCPorF+
// SIG // CiaZ9eRpL5gdLfXZqbId5RsCAwEAAaOCATowggE2MA8G
// SIG // A1UdEwEB/wQFMAMBAf8wHQYDVR0OBBYEFOzX44LScV1k
// SIG // TN8uZz/nupiuHA9PMB8GA1UdIwQYMBaAFEXroq/0ksuC
// SIG // MS1Ri6enIZ3zbcgPMA4GA1UdDwEB/wQEAwIBhjB5Bggr
// SIG // BgEFBQcBAQRtMGswJAYIKwYBBQUHMAGGGGh0dHA6Ly9v
// SIG // Y3NwLmRpZ2ljZXJ0LmNvbTBDBggrBgEFBQcwAoY3aHR0
// SIG // cDovL2NhY2VydHMuZGlnaWNlcnQuY29tL0RpZ2lDZXJ0
// SIG // QXNzdXJlZElEUm9vdENBLmNydDBFBgNVHR8EPjA8MDqg
// SIG // OKA2hjRodHRwOi8vY3JsMy5kaWdpY2VydC5jb20vRGln
// SIG // aUNlcnRBc3N1cmVkSURSb290Q0EuY3JsMBEGA1UdIAQK
// SIG // MAgwBgYEVR0gADANBgkqhkiG9w0BAQwFAAOCAQEAcKC/
// SIG // Q1xV5zhfoKN0Gz22Ftf3v1cHvZqsoYcs7IVeqRq7IviH
// SIG // GmlUIu2kiHdtvRoU9BNKei8ttzjv9P+Aufih9/Jy3iS8
// SIG // UgPITtAq3votVs/59PesMHqai7Je1M/RQ0SbQyHrlnKh
// SIG // SLSZy51PpwYDE3cnRNTnf+hZqPC/Lwum6fI0POz3A8eH
// SIG // qNJMQBk1RmppVLC4oVaO7KTVPeix3P0c2PR3WlxUjG/v
// SIG // oVA9/HYJaISfb8rbII01YBwCA8sgsKxYoA5AY8WYIsGy
// SIG // WfVVa88nq2x2zm8jLfR+cWojayL/ErhULSd+2DrZ8LaH
// SIG // lv1b0VysGMNNn3O3AamfV6peKOK5lDGCA3YwggNyAgEB
// SIG // MHcwYzELMAkGA1UEBhMCVVMxFzAVBgNVBAoTDkRpZ2lD
// SIG // ZXJ0LCBJbmMuMTswOQYDVQQDEzJEaWdpQ2VydCBUcnVz
// SIG // dGVkIEc0IFJTQTQwOTYgU0hBMjU2IFRpbWVTdGFtcGlu
// SIG // ZyBDQQIQC65mvFq6f5WHxvnpBOMzBDANBglghkgBZQME
// SIG // AgEFAKCB0TAaBgkqhkiG9w0BCQMxDQYLKoZIhvcNAQkQ
// SIG // AQQwHAYJKoZIhvcNAQkFMQ8XDTI1MDEyMjIwMDgyOFow
// SIG // KwYLKoZIhvcNAQkQAgwxHDAaMBgwFgQU29OF7mLb0j57
// SIG // 5PZxSFCHJNWGW0UwLwYJKoZIhvcNAQkEMSIEII/1mWzd
// SIG // 7ORjhcwEJenbGExwLwLad0dTHxDFplhzB0dzMDcGCyqG
// SIG // SIb3DQEJEAIvMSgwJjAkMCIEIHZ2n6jyYy8fQws6IzCu
// SIG // 1lZ1/tdz2wXWZbkFk5hDj5rbMA0GCSqGSIb3DQEBAQUA
// SIG // BIICABK1Uq5FLPFkrWWKuIyz33mPBtk+PPXUWE5ie2zp
// SIG // CFtpbYIgiSWGzLyLXxtP7qaj0//k8EvEPqvLOCq3vUpX
// SIG // lx5I1MTLHA/gx6GpMZNfKcTcnffV4W5cMA5DWdFdWDia
// SIG // P4YOppzMfhsWa/k37EP9yzsvFs6Oq8eE1rR5ucSh6InD
// SIG // bF/yOKIS95pL4VfhCERUXjI5AeClA//qrBeOfalIzvZI
// SIG // jLGLyaTHhYLi/W9SCPgKVW0xWnk4rZ7xZimZY7AJ5nSA
// SIG // D5l8ufEa051KLJJT01J01WjAQSH7nimz76g9qsSyA8IJ
// SIG // mmiXrT5nwQGnppfcebHRf1oWwAfq3WXvrPs86oLErlgs
// SIG // GSOy3skgaJX6jnoAB4XrLOQ3yuYD+7p8or+QElrCqg1m
// SIG // zPg1EoOZbynFI3HpynbGn82IMrgWmzrnVgPCcm1aaKO7
// SIG // epqKR1sNSrTH5BfZh9sa8DINKiY7mymXll1TAIkF9nkf
// SIG // bd2BPN5F94evKJF63qinsYVp/ERUt8QBHlkQ2dqnE3vr
// SIG // zKz1ykKBZcGkZqghG31znECoBDACVMUFC/+ZdgpZnbNT
// SIG // YiYkN/JGhGUWIkoOr+HaUSLKCJGadxNZ0UahUjloFBDK
// SIG // fu1riVHlDPejaOLOsJz4wIBEq0gQ7JkIlQTHoAvbN9gp
// SIG // sWhLDwIBwYQ8rnK37nIzYBOad15p
// SIG // End signature block
